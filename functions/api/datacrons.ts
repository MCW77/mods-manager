import type { ResolvedAffix } from "../domain/comlink/Affix";
import type { BattleTargetingRule } from "../domain/comlink/BattleTargetingRule";
import type { Category } from "../domain/comlink/Category";
import type { ComlinkEnvironment } from "../domain/comlink/ComlinkEnvironment";
import { callComlink, withRetry } from "../domain/comlink/comlinkFetch";
import type { GameDataSegment } from "../domain/comlink/GameDataSegment";
import type { RawAbility } from "../domain/comlink/RawAbility";
import { RawMaterial } from "../domain/comlink/RawMaterial";
import { ResolvedDatacronSet } from "../domain/comlink/ResolvedDatacronSet";
import { ResolvedSetMaterial } from "../domain/comlink/ResolvedSetMaterial";

interface KvMeta {
  version: string;
  lastCheckedAt: number;
}

export interface DatacronResponsePayload {
  version: string;
  datacronSet: Record<string, ResolvedDatacronSet>;
  datacronTemplate: unknown[];
  affixes: Record<string, ResolvedAffix[]>;
}

// --- 5. Hilfsfunktionen ---

const CHECK_INTERVAL_MS = 60 * 60 * 1000; // 1 Stunde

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

async function fetchSegment1Data(
  env: ComlinkEnvironment,
  version: string,
  neededRuleIds: Set<string>,
  neededMaterialIds: Set<string>,
) {
  const segment1 = await withRetry(() =>
    callComlink<GameDataSegment>(env, "/data", {
      version,
      includePveUnits: false,
      requestSegment: 1,
    }),
  );

  const targetingRuleMap = new Map<string, BattleTargetingRule>();
  const neededCategoryIds = new Set<string>();

  for (const battleTargetingRule of segment1.battleTargetingRule ?? []) {
    if (neededRuleIds.has(battleTargetingRule.id)) {
      targetingRuleMap.set(battleTargetingRule.id, battleTargetingRule);
      for (const category of battleTargetingRule.category?.category ?? []) {
        if (!category.exclude && category.categoryId) {
          neededCategoryIds.add(category.categoryId);
        }
      }
    }
  }

  const categoriesById = new Map<string, Category>();
  for (const c of segment1.category ?? []) {
    if (neededCategoryIds.has(c.id)) {
      categoriesById.set(c.id, c);
    }
  }

  const materialsById = new Map<string, RawMaterial>();
  for (const material of segment1.material ?? []) {
    if (neededMaterialIds.has(material.id)) {
      materialsById.set(material.id, material);
    }
  }

  return { targetingRuleMap, categoriesById, materialsById };
}

async function fetchSegment2Data(
  env: ComlinkEnvironment,
  version: string,
  neededIds: Set<string>,
): Promise<{ abilityMap: Map<string, RawAbility> }> {
  const segment2 = await withRetry(() =>
    callComlink<GameDataSegment>(env, "/data", {
      version,
      includePveUnits: false,
      requestSegment: 2,
    }),
  );
  console.log("Fetched segment 2 data:", {
    abilityCount: segment2.ability?.length ?? 0,
  });

  const abilityMap = new Map<string, RawAbility>();
  for (const ability of segment2.ability ?? []) {
    if (neededIds.has(ability.id)) {
      abilityMap.set(ability.id, ability);
    }
  }
  console.log("Filtered abilities:", { abilityMapCount: abilityMap.size });
  return { abilityMap };
}

async function fetchSegment4Data(env: ComlinkEnvironment, version: string) {
  const segment4 = await withRetry(() =>
    callComlink<GameDataSegment>(env, "/data", {
      version,
      includePveUnits: false,
      requestSegment: 4,
    }),
  );
  console.log("Fetched segment 4 data:", {
    datacronSetCount: segment4.datacronSet?.length ?? 0,
    datacronTemplateCount: segment4.datacronTemplate?.length ?? 0,
    affixTemplateSetsCount: segment4.datacronAffixTemplateSet?.length ?? 0,
  });

  // Nur das extrahieren, was wir wirklich brauchen:
  return {
    datacronSet: segment4.datacronSet ?? [],
    datacronTemplate: segment4.datacronTemplate ?? [],
    affixTemplateSets: segment4.datacronAffixTemplateSet ?? [],
  };
}

async function fetchLocalization(
  env: ComlinkEnvironment,
  version: string,
): Promise<Record<string, string>> {
  const locBundle = await withRetry(() =>
    callComlink<Record<string, unknown>>(
      env,
      "/localization",
      { id: `${version}:ENG_US` },
      { unzip: true },
    ),
  );
  return parseLocalization(locBundle["Loc_ENG_US.txt"]);
}

async function syncDatacrons(
  env: ComlinkEnvironment,
  oldLastCheckedAt: number,
  existingVersion?: string,
): Promise<string | undefined> {
  const now = Date.now();
  try {
    if (existingVersion) {
      await env.MMDC.put(
        "datacrons:meta",
        JSON.stringify({ version: existingVersion, lastCheckedAt: now }),
      );
    }

    const latestMeta = await withRetry(() =>
      callComlink<{ latestGamedataVersion: string; latestLocalizationBundleVersion: string }>(
        env,
        "/metadata",
      ),
    );

    if (latestMeta.latestGamedataVersion !== existingVersion) {
      // Hier deine bestehende Segment-Abfrage, Lokalisierung & env.MMDC.put("datacrons:data", ...)
      console.log("4.4", "New version detected, fetching game data segments...");
      // Segmente sequenziell abrufen (schont das 0,5-GB-RAM-Limit auf Railway)
      const segment4 = await fetchSegment4Data(env, latestMeta.latestGamedataVersion);
      console.log("5", {
        segment4: {
          datacronSetCount: segment4.datacronSet.length,
          affixTemplateSetsCount: segment4.affixTemplateSets.length,
        },
      });

      const affixTemplateSets = segment4.affixTemplateSets ?? [];
      const rawDatacronSets = segment4.datacronSet ?? [];

      // Benötigte abilityIds und ruleIds sammeln
      const neededAbilityIds = new Set<string>();
      const neededRuleIds = new Set<string>();

      for (const affixTemplateSet of affixTemplateSets) {
        for (const affix of affixTemplateSet.affix ?? []) {
          if (affix.abilityId) neededAbilityIds.add(affix.abilityId);
          if (affix.targetRule) neededRuleIds.add(affix.targetRule);
        }
      }

      // Benötigte materialIds aus allen DatacronSets sammeln
      const neededMaterialIds = new Set<string>();
      for (const rawDatacronSet of rawDatacronSets) {
        for (const setMaterial of rawDatacronSet.setMaterial ?? []) {
          if (setMaterial.materialId) neededMaterialIds.add(setMaterial.materialId);
        }
      }

      console.log("6", { neededAbilityIds, neededRuleIds, neededMaterialIds });
      const segment2 = await fetchSegment2Data(
        env,
        latestMeta.latestGamedataVersion,
        neededAbilityIds,
      );
      console.log("7", { segment2: { abilityMapCount: segment2.abilityMap.size } });
      const segment1 = await fetchSegment1Data(
        env,
        latestMeta.latestGamedataVersion,
        neededRuleIds,
        neededMaterialIds,
      );
      console.log("8", {
        segment1: {
          targetingRuleMapCount: segment1.targetingRuleMap.size,
          categoriesByIdCount: segment1.categoriesById.size,
          materialsByIdCount: segment1.materialsById.size,
        },
      });
      // Lokalisierung laden & parsen (unzip: true liefert JSON-Map der Dateien)
      const locStrings = await fetchLocalization(env, latestMeta.latestLocalizationBundleVersion);
      console.log("9", { locStrings: Object.keys(locStrings).length });

      // DatacronSets in dein { [id]: ResolvedDatacronSet }-Format umwandeln
      const datacronSetsById: Record<string, ResolvedDatacronSet> = {};

      for (const rawDatacronSet of rawDatacronSets) {
        const setMaterials: Record<string, ResolvedSetMaterial> = {};

        for (const setMaterial of rawDatacronSet.setMaterial ?? []) {
          const material = segment1.materialsById.get(setMaterial.materialId);
          const matName = material?.nameKey
            ? cleanLocText(locStrings[material.nameKey])
            : setMaterial.materialId;
          let matIcon = material?.iconKey ?? "";
          if (matIcon && !matIcon.endsWith(".png")) {
            matIcon = `${matIcon}.png`;
          }

          setMaterials[setMaterial.materialId] = {
            displayName: matName,
            icon: matIcon,
          };
        }

        datacronSetsById[String(rawDatacronSet.id)] = {
          id: rawDatacronSet.id,
          displayName:
            cleanLocText(locStrings[rawDatacronSet.displayName]) || rawDatacronSet.displayName,
          expirationTimeMs: Number(rawDatacronSet.expirationTimeMs),
          icon: rawDatacronSet.icon,
          tier: rawDatacronSet.tier ?? [],
          detailPrefab: rawDatacronSet.detailPrefab,
          setMaterial: rawDatacronSet.setMaterial ?? [],
          focusedTier: rawDatacronSet.focusedTier ?? [],
          setMaterials,
        };
      }
      console.log("10", { datacronSetsByIdCount: Object.keys(datacronSetsById).length });

      const resolveTargetParam = (
        targetRuleId: string,
      ): { targetText: string; targetCategory: string } => {
        if (!targetRuleId) return { targetText: "", targetCategory: "" };
        const rule = segment1.targetingRuleMap.get(targetRuleId);
        const includedCats = (rule?.category?.category ?? []).filter((c) => !c.exclude);
        if (includedCats.length === 0) return { targetText: "", targetCategory: "" };

        const firstCatId = includedCats[0].categoryId;
        const catObj = segment1.categoriesById.get(firstCatId);
        const targetText = catObj?.descKey ? cleanLocText(locStrings[catObj.descKey]) : "";
        return { targetText, targetCategory: firstCatId };
      };
      console.log("11", { resolveTargetParam: resolveTargetParam("targetRule_1") });

      // Affixes aufbauen & {0} ersetzen
      const affixesById: Record<string, ResolvedAffix[]> = {};

      for (const templateSet of affixTemplateSets) {
        affixesById[templateSet.id] = (templateSet.affix ?? []).map((affix) => {
          const ability = affix.abilityId
            ? (segment2.abilityMap.get(affix.abilityId) ?? null)
            : null;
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
      console.log("12", { affixesByIdCount: Object.keys(affixesById).length });

      const datacronData: DatacronResponsePayload = {
        version: latestMeta.latestGamedataVersion,
        datacronSet: datacronSetsById,
        datacronTemplate: segment4.datacronTemplate ?? [],
        affixes: affixesById,
      };
      await env.MMDC.put("datacrons:data", JSON.stringify(datacronData));
      await env.MMDC.put(
        "datacrons:meta",
        JSON.stringify({
          version: latestMeta.latestGamedataVersion,
          lastCheckedAt: now,
        } satisfies KvMeta),
      );
    }

    return latestMeta.latestGamedataVersion;
  } catch (err) {
    console.error("Background datacron sync failed:", err);
    if (existingVersion) {
      await env.MMDC.put(
        "datacrons:meta",
        JSON.stringify({ version: existingVersion, lastCheckedAt: oldLastCheckedAt }),
      );
    }
    return existingVersion;
  }
}

// --- 6. Cloudflare Pages Function Handler ---

export const onRequestGet: PagesFunction<ComlinkEnvironment> = async (context) => {
  const { request, env } = context;
  const url = new URL(request.url);
  const clientVersion = url.searchParams.get("version");
  console.log("1");
  // 1. CORS / Origin-Check
  const origin = request.headers.get("Origin");
  if (origin && env.ALLOWED_ORIGIN && origin !== env.ALLOWED_ORIGIN) {
    return new Response(JSON.stringify({ error: "Unauthorized origin" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }
  console.log("2");

  try {
    // 2. Metadaten aus KV prüfen
    const meta = await env.MMDC.get<KvMeta>("datacrons:meta", { type: "json" });
    let currentVersion = meta?.version;
    const isStale = !meta?.lastCheckedAt || Date.now() - meta.lastCheckedAt > CHECK_INTERVAL_MS;
    console.log("3", { currentVersion, lastCheckedAt: meta?.lastCheckedAt });

    if (!currentVersion) {
      currentVersion = await syncDatacrons(env, meta?.lastCheckedAt ?? 0);
    } else if (isStale) {
      context.waitUntil(syncDatacrons(env, meta?.lastCheckedAt ?? 0, currentVersion));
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
    const stack = err instanceof Error ? err.stack : undefined;
    return new Response(
      JSON.stringify({ error: "Failed to fetch datacron game data", details: message, stack }),
      {
        status: 502,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
};
