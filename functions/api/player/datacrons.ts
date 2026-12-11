import ComlinkStub from "@swgoh-utils/comlink";

// --- 1. Environment & KV Interfaces ---

interface Env {
  MMDC: KVNamespace;
  COMLINK_URL: string;
  ACCESS_KEY: string;
  SECRET_KEY: string;
  ALLOWED_ORIGIN?: string;
}

interface KvMeta {
  version: string;
  lastCheckedAt: number;
}

// --- 2. Rohe Comlink-Datenstrukturen ---

interface MetaData {
  latestGamedataVersion: string;
  latestLocalizationBundleVersion: string;
}

interface RawAffix {
  abilityId: string;
  targetRule: string;
  statType: number;
  statValueMin: number;
  statValueMax: number;
  minTier: number;
  maxTier: number;
  tag: string[];
  scopeIcon: string;
  [key: string]: unknown;
}

interface RawAffixTemplateSet {
  id: string;
  affix?: RawAffix[];
}

interface RawAbility {
  id: string;
  nameKey?: string;
  descKey?: string;
  [key: string]: unknown;
}

interface RuleCategoryEntry {
  categoryId: string;
  exclude?: boolean;
}

interface BattleTargetingRule {
  id: string;
  category?: {
    category?: RuleCategoryEntry[];
  };
}

interface Category {
  id: string;
  descKey?: string;
}

interface GameDataSegment {
  datacronSet?: unknown[];
  datacronTemplate?: unknown[];
  datacronAffixTemplateSet?: RawAffixTemplateSet[];
  ability?: RawAbility[];
  battleTargetingRule?: BattleTargetingRule[];
  category?: Category[];
}

// --- 3. Aufgelöste Zielstrukturen (Response) ---

export interface ResolvedAffix extends RawAffix {
  name: string;
  description: string;
  targetCategory: string;
  abilityData: RawAbility | null;
}

export interface DatacronResponsePayload {
  version: string;
  datacronSet: unknown[];
  datacronTemplate: unknown[];
  affixes: Record<string, ResolvedAffix[]>;
}

const CHECK_INTERVAL_MS = 60 * 60 * 1000; // 1 Stunde

async function withRetry<T>(fn: () => Promise<T>, retries = 2, delayMs = 3000): Promise<T> {
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries) throw err;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw new Error("Retry failed");
}

// Hilfsfunktion: Bereinigt SWGOH-Farbtags wie [c][ffff33]...[ -][/c]
function cleanLocText(text?: string): string {
  if (!text) return "";
  return text.replace(/\[\/?c\]|\[[0-9a-fA-F]{6}\]|\[-\]/g, "");
}

// Hilfsfunktion: Parst Loc_ENG_US.txt (falls Comlink einen String statt Objekt liefert)
function parseLocalization(rawLoc: unknown): Record<string, string> {
  if (!rawLoc) return {};
  if (typeof rawLoc === "object") return rawLoc as Record<string, string>;
  if (typeof rawLoc !== "string") return {};
  const map: Record<string, string> = {};
  for (const line of rawLoc.split("\n")) {
    if (!line || line.startsWith("#")) continue;
    const eqIndex = line.indexOf("=");
    if (eqIndex > 0) {
      map[line.slice(0, eqIndex).trim()] = line.slice(eqIndex + 1).trim();
    }
  }
  return map;
}

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const url = new URL(request.url);
  const clientVersion = url.searchParams.get("version");

  // 1. CORS / Origin-Check
  const origin = request.headers.get("Origin");
  if (origin && origin !== env.ALLOWED_ORIGIN) {
    return new Response(JSON.stringify({ error: "Unauthorized origin" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 2. Metadaten aus KV prüfen
  const meta: KvMeta | null = await env.MMDC.get("datacrons:meta", { type: "json" });
  const now = Date.now();
  let currentVersion = meta?.version;

  // 3. Railway nur aufwecken, wenn keine Daten vorhanden oder > 1 Stunde vergangen
  if (!currentVersion || !meta?.lastCheckedAt || now - meta.lastCheckedAt > CHECK_INTERVAL_MS) {
    const client = new ComlinkStub({
      url: env.COMLINK_URL,
      accessKey: env.ACCESS_KEY,
      secretKey: env.SECRET_KEY,
      compression: true,
    });

    const latestMeta = await withRetry<MetaData>(() => client.getMetaData());
    const latestVersion = latestMeta.latestGamedataVersion;

    if (latestVersion !== currentVersion) {
      // A) Segmente laden (Segment 4 für Datacrons, Segment 2 für Abilities, Segment 1 für Rules/Categories)
      const segment1 = await withRetry<GameDataSegment>(() =>
        client.getGameData(latestVersion, false, 1),
      );
      const segment2 = await withRetry<GameDataSegment>(() =>
        client.getGameData(latestVersion, false, 2),
      );
      const segment4 = await withRetry<GameDataSegment>(() =>
        client.getGameData(latestVersion, false, 4),
      );

      // Falls battleTargetingRule oder category in einem anderen Segment liegen, Fallback prüfen
      const allRules = segment1.battleTargetingRule || segment4.battleTargetingRule || [];
      const allCategories = segment1.category || segment4.category || [];
      const affixTemplateSets = segment4.datacronAffixTemplateSet || [];

      // B) Lokalisierung laden & parsen
      const locBundle = await withRetry<Record<string, unknown>>(() =>
        client.getLocalizationBundle(latestMeta.latestLocalizationBundleVersion, true),
      );
      const locStrings = parseLocalization(locBundle["Loc_ENG_US.txt"]);

      // C) Schnelle Lookup-Maps aufbauen
      const neededAbilityIds = new Set();
      for (const ts of affixTemplateSets) {
        for (const affix of ts.affix || []) {
          if (affix.abilityId) neededAbilityIds.add(affix.abilityId);
        }
      }

      const abilityMap = new Map();
      for (const ab of segment2.ability || []) {
        if (neededAbilityIds.has(ab.id)) abilityMap.set(ab.id, ab);
      }

      const targetingRuleMap = new Map(allRules.map((r) => [r.id, r]));
      const categoryMap = new Map(allCategories.map((c) => [c.id, c]));

      // Hilfsfunktion zur Auflösung von targetRule -> {0} Text & categoryId
      const resolveTargetParam = (targetRuleId: string) => {
        if (!targetRuleId) return { targetText: "", targetCategory: "" };
        const rule = targetingRuleMap.get(targetRuleId);
        const includedCats = (rule?.category?.category || []).filter((c) => !c.exclude);
        if (includedCats.length === 0) return { targetText: "", targetCategory: "" };

        const firstCatId = includedCats[0].categoryId;
        const catObj = categoryMap.get(firstCatId);
        const targetText = catObj?.descKey ? cleanLocText(locStrings[catObj.descKey]) : "";
        return { targetText, targetCategory: firstCatId };
      };

      // D) Affixes in dein { [id]: [...] }-Format umwandeln & {0} ersetzen
      const affixesById: Record<string, any[]> = {};

      for (const templateSet of affixTemplateSets) {
        affixesById[templateSet.id] = (templateSet.affix || []).map((affix) => {
          const ability = affix.abilityId ? abilityMap.get(affix.abilityId) : null;
          const { targetText, targetCategory } = resolveTargetParam(affix.targetRule);

          let name = ability?.nameKey ? cleanLocText(locStrings[ability.nameKey]) : "";
          let description = ability?.descKey ? cleanLocText(locStrings[ability.descKey]) : "";

          // Platzhalter {0} durch den aufgelösten Zielnamen ersetzen
          if (targetText) {
            name = name.replace(/\{0\}/g, targetText);
            description = description.replace(/\{0\}/g, targetText);
          }

          return {
            ...affix,
            name,
            description,
            targetCategory,
            abilityData: ability || null,
          };
        });
      }

      const datacronData = {
        version: latestVersion,
        datacronSet: segment4.datacronSet || [],
        datacronTemplate: segment4.datacronTemplate || [],
        affixes: affixesById,
      };

      await env.MMDC.put("datacrons:data", JSON.stringify(datacronData));
      currentVersion = latestVersion;
    }

    await env.MMDC.put(
      "datacrons:meta",
      JSON.stringify({ version: currentVersion, lastCheckedAt: now }),
    );
  }

  // 4. Frontend hat bereits die aktuelle Version -> 304 Not Modified
  if (clientVersion && clientVersion === currentVersion) {
    return new Response(null, {
      status: 304,
      headers: {
        "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      },
    });
  }

  // 5. Neue Daten aus KV ausliefern
  const cachedData = await env.MMDC.get("datacrons:data");
  return new Response(cachedData, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
    },
  });
};
