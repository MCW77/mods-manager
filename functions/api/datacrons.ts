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

// --- 6. Cloudflare Pages Function Handler ---

export const onRequestGet: PagesFunction<ComlinkEnvironment> = async (context) => {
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

    // 3. Railway nur aufwecken, wenn keine Daten vorhanden oder > 1 Stunde vergangen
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
        const segment4 = await withRetry(() =>
          callComlink<GameDataSegment>(env, "/data", {
            version: latestVersion,
            includePveUnits: false,
            requestSegment: 4,
          }),
        );
        const segment2 = await withRetry(() =>
          callComlink<GameDataSegment>(env, "/data", {
            version: latestVersion,
            includePveUnits: false,
            requestSegment: 2,
          }),
        );
        const segment1 = await withRetry(() =>
          callComlink<GameDataSegment>(env, "/data", {
            version: latestVersion,
            includePveUnits: false,
            requestSegment: 1,
          }),
        );

        // Segment 3 zusätzlich laden (für material-Definitionen)
        const segment3 = await withRetry(() =>
          callComlink<GameDataSegment>(env, "/data", {
            version: latestVersion,
            includePveUnits: false,
            requestSegment: 3,
          }),
        );

        const allRules = segment1.battleTargetingRule ?? segment4.battleTargetingRule ?? [];
        const allCategories = segment1.category ?? segment4.category ?? [];
        const affixTemplateSets = segment4.datacronAffixTemplateSet ?? [];

        // Lokalisierung laden & parsen (unzip: true liefert JSON-Map der Dateien)
        const locBundle = await withRetry(() =>
          callComlink<Record<string, unknown>>(
            env,
            "/localization",
            { id: `${latestMeta.latestLocalizationBundleVersion}:ENG_US` },
            { unzip: true },
          ),
        );
        const locStrings = parseLocalization(locBundle["Loc_ENG_US.txt"]);

        const allMaterials = segment3.material ?? segment4.material ?? [];
        const rawDatacronSets = segment4.datacronSet ?? [];

        // Benötigte materialIds aus allen DatacronSets sammeln
        const neededMaterialIds = new Set<string>();
        for (const rawDatacronSet of rawDatacronSets) {
          for (const setMaterial of rawDatacronSet.setMaterial ?? []) {
            if (setMaterial.materialId) neededMaterialIds.add(setMaterial.materialId);
          }
        }

        const materialMap = new Map<string, RawMaterial>();
        for (const material of allMaterials) {
          if (neededMaterialIds.has(material.id)) {
            materialMap.set(material.id, material);
          }
        }

        // DatacronSets in dein { [id]: ResolvedDatacronSet }-Format umwandeln
        const datacronSetsById: Record<string, ResolvedDatacronSet> = {};

        for (const rawDatacronSet of rawDatacronSets) {
          const setMaterials: Record<string, ResolvedSetMaterial> = {};

          for (const setMaterial of rawDatacronSet.setMaterial ?? []) {
            const material = materialMap.get(setMaterial.materialId);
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
        for (const ab of segment2.ability ?? []) {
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
          datacronSet: datacronSetsById,
          datacronTemplate: segment4.datacronTemplate ?? [],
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
