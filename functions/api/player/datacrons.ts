// --- 1. Environment & KV Interfaces ---

interface Env {
  MMDC: KVNamespace;
  COMLINK_URL: string;
  ACCESS_KEY?: string;
  SECRET_KEY?: string;
  ALLOWED_ORIGIN?: string;
}

interface KvMeta {
  version: string;
  lastCheckedAt: number;
}

// --- 2. Rohe Comlink-Datenstrukturen ---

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

// --- 4. Nativer Comlink Fetch-Client mit HMAC-Signatur ---

async function sha256Hex(data: string): Promise<string> {
  const encoded = new TextEncoder().encode(data);
  const hashBuffer = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmacSha256Hex(secret: string, data: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function callComlink<T>(
  env: Env,
  path: string,
  payload: Record<string, unknown> = {},
): Promise<T> {
  const baseUrl = env.COMLINK_URL.replace(/\/$/, "");
  const bodyStr = JSON.stringify({ payload });
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // HMAC-Signierung anhängen, falls ACCESS_KEY & SECRET_KEY gesetzt sind
  if (env.ACCESS_KEY && env.SECRET_KEY) {
    const reqTime = String(Date.now());
    const bodyHash = await sha256Hex(bodyStr);
    const stringToSign = `${reqTime}POST${path}${bodyHash}`;
    const signature = await hmacSha256Hex(env.SECRET_KEY, stringToSign);

    headers["X-Date"] = reqTime;
    headers["Authorization"] = `HMAC-SHA256 Credential=${env.ACCESS_KEY},Signature=${signature}`;
  }

  const res = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers,
    body: bodyStr,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Comlink ${path} failed (${res.status}): ${errText}`);
  }

  return res.json() as Promise<T>;
}

// --- 5. Hilfsfunktionen ---

const CHECK_INTERVAL_MS = 15 * 60 * 1000; // 15 Minuten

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

function cleanLocText(text?: string): string {
  if (!text) return "";
  return text.replace(/\[\/?c\]|\[[0-9a-fA-F]{6}\]|\[-\]/g, "");
}

function parseLocalization(rawLoc: unknown): Record<string, string> {
  if (!rawLoc) return {};
  if (typeof rawLoc === "object") {
    return rawLoc as Record<string, string>;
  }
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

// --- 6. Cloudflare Pages Function Handler ---

export const onRequestGet: PagesFunction<Env> = async (context) => {
  const { request, env } = context;
  const url = new URL(request.url);
  const clientVersion = url.searchParams.get("version");

  // 1. CORS / Origin-Check
  const origin = request.headers.get("Origin");
  if (origin && env.ALLOWED_ORIGIN && origin !== env.ALLOWED_ORIGIN) {
    return new Response(JSON.stringify({ error: "Unauthorized origin" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    // 2. Metadaten aus KV prüfen
    const meta = await env.MMDC.get<KvMeta>("datacrons:meta", { type: "json" });
    const now = Date.now();
    let currentVersion = meta?.version;

    // 3. Railway nur aufwecken, wenn keine Daten vorhanden oder > 15 Min. vergangen
    if (!currentVersion || !meta?.lastCheckedAt || now - meta.lastCheckedAt > CHECK_INTERVAL_MS) {
      const latestMeta = await withRetry(() =>
        callComlink<{
          latestGamedataVersion: string;
          latestLocalizationBundleVersion: string;
        }>(env, "/metadata"),
      );

      const latestVersion = latestMeta.latestGamedataVersion;

      if (latestVersion !== currentVersion) {
        // Segmente sequenziell abrufen (schont das 0,5-GB-RAM-Limit auf Railway)
        const seg4 = await withRetry(() =>
          callComlink<GameDataSegment>(env, "/data", {
            version: latestVersion,
            includePveUnits: false,
            requestSegment: 4,
          }),
        );
        const seg2 = await withRetry(() =>
          callComlink<GameDataSegment>(env, "/data", {
            version: latestVersion,
            includePveUnits: false,
            requestSegment: 2,
          }),
        );
        const seg1 = await withRetry(() =>
          callComlink<GameDataSegment>(env, "/data", {
            version: latestVersion,
            includePveUnits: false,
            requestSegment: 1,
          }),
        );

        const allRules = seg1.battleTargetingRule ?? seg4.battleTargetingRule ?? [];
        const allCategories = seg1.category ?? seg4.category ?? [];
        const affixTemplateSets = seg4.datacronAffixTemplateSet ?? [];

        // Lokalisierung laden & parsen (unzip: true liefert JSON-Map der Dateien)
        const locBundle = await withRetry(() =>
          callComlink<Record<string, unknown>>(env, "/localization", {
            id: latestMeta.latestLocalizationBundleVersion,
            unzip: true,
          }),
        );
        const locStrings = parseLocalization(locBundle["Loc_ENG_US.txt"]);

        // Benötigte abilityIds sammeln
        const neededAbilityIds = new Set<string>();
        for (const ts of affixTemplateSets) {
          for (const affix of ts.affix ?? []) {
            if (affix.abilityId) {
              neededAbilityIds.add(affix.abilityId);
            }
          }
        }

        // Lookup-Maps aufbauen
        const abilityMap = new Map<string, RawAbility>();
        for (const ab of seg2.ability ?? []) {
          if (neededAbilityIds.has(ab.id)) {
            abilityMap.set(ab.id, ab);
          }
        }

        const targetingRuleMap = new Map<string, BattleTargetingRule>(
          allRules.map((r) => [r.id, r]),
        );
        const categoryMap = new Map<string, Category>(allCategories.map((c) => [c.id, c]));

        const resolveTargetParam = (
          targetRuleId: string,
        ): { targetText: string; targetCategory: string } => {
          if (!targetRuleId) return { targetText: "", targetCategory: "" };
          const rule = targetingRuleMap.get(targetRuleId);
          const includedCats = (rule?.category?.category ?? []).filter((c) => !c.exclude);
          if (includedCats.length === 0) return { targetText: "", targetCategory: "" };

          const firstCatId = includedCats[0].categoryId;
          const catObj = categoryMap.get(firstCatId);
          const targetText = catObj?.descKey ? cleanLocText(locStrings[catObj.descKey]) : "";
          return { targetText, targetCategory: firstCatId };
        };

        // Affixes aufbauen & {0} ersetzen
        const affixesById: Record<string, ResolvedAffix[]> = {};

        for (const templateSet of affixTemplateSets) {
          affixesById[templateSet.id] = (templateSet.affix ?? []).map((affix) => {
            const ability = affix.abilityId ? (abilityMap.get(affix.abilityId) ?? null) : null;
            const { targetText, targetCategory } = resolveTargetParam(affix.targetRule);

            let name = ability?.nameKey ? cleanLocText(locStrings[ability.nameKey]) : "";
            let description = ability?.descKey ? cleanLocText(locStrings[ability.descKey]) : "";

            if (targetText) {
              name = name.replace(/\{0\}/g, targetText);
              description = description.replace(/\{0\}/g, targetText);
            }

            return {
              ...affix,
              name,
              description,
              targetCategory,
              abilityData: ability,
            };
          });
        }

        const datacronData: DatacronResponsePayload = {
          version: latestVersion,
          datacronSet: seg4.datacronSet ?? [],
          datacronTemplate: seg4.datacronTemplate ?? [],
          affixes: affixesById,
        };
        await env.MMDC.put("datacrons:data", JSON.stringify(datacronData));
        currentVersion = latestVersion;
      }
      await env.MMDC.put(
        "datacrons:meta",
        JSON.stringify({ version: currentVersion, lastCheckedAt: now } satisfies KvMeta),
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
    if (!cachedData) {
      return new Response(JSON.stringify({ error: "Datacron cache empty" }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(cachedData, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: "Failed to fetch datacron game data", details: message }),
      {
        status: 502,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
};
