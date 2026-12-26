import type { GameBattleTargetingRule } from "../domain/comlink/GameData/GameBattleTargetingRule";
import type { GameCategory } from "../domain/comlink/GameData/GameCategory";
import type { ComlinkEnvironment } from "../domain/comlink/ComlinkEnvironment";
import { callComlink, withRetry } from "../domain/comlink/comlinkFetch";
import type { GGAffix } from "../domain/swgohgg/GGAffix";
import type { DatacronsGameData } from "../domain/comlink/GameData/DatacronsGameData";
import { itemIds } from "../domain/comlink/ItemIds";
import type { GameAbility } from "../domain/comlink/GameData/GameAbility";
import { MMDatacronSet } from "../domain/Response/ResponseDatacronSet";
import { fromGGAffixes, ResponseAffixes } from "../domain/Response/ResponseAffixes";

const corsHeaders = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

interface KvMeta {
  version: string;
  lastCheckedAt: number;
}

export interface DatacronResponsePayload {
  version: string;
  datacronSet: Record<string, MMDatacronSet>;
  datacronTemplate: unknown[];
  affixes: ResponseAffixes;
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
    const eqIndex = line.indexOf("|");
    if (eqIndex > 0) {
      map[line.slice(0, eqIndex).trim()] = line.slice(eqIndex + 1).trim();
    }
  }
  return map;
}

async function fetchAffixes(env: ComlinkEnvironment) {
  const url = `https://swgoh.gg/api/datacron-affix-template-sets/`;

  const response = await fetch(url, {
    method: "GET",
    headers: {
      "content-type": "application/json",
      "x-gg-bot-access": env["SWGOHGG_APIKEY"],
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch GGAffixes: ${response.status} ${response.statusText}`);
  }

  let affixes: ResponseAffixes = {};
  try {
    const responseData = (await response.json()) satisfies GGAffix[];

    affixes = fromGGAffixes(responseData);
  } catch (error) {
    console.error("Error parsing GGAffixes response:", error);
    throw new Error("Failed to parse GGAffixes response");
  }

  return affixes;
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
      // Segmente sequenziell abrufen (schont das 0,5-GB-RAM-Limit auf Railway)

      const comLinkData = await withRetry(() =>
        callComlink<DatacronsGameData>(env, "/data", {
          version: latestMeta.latestGamedataVersion,
          includePveUnits: false,
          items: String(
            Number(itemIds.datacronSet) +
              Number(itemIds.datacronTemplate) +
              Number(itemIds.datacronAffixTemplateSet) +
              Number(itemIds.ability) +
              Number(itemIds.battleTargetingRule) +
              Number(itemIds.category),
          ),
        }),
      );

      const affixesFromSwgohGG = await fetchAffixes(env);
      const gameAffixTemplateSets = comLinkData.datacronAffixTemplateSet ?? [];
      const gameDatacronSets = comLinkData.datacronSet ?? [];

      // Benötigte abilityIds und ruleIds sammeln
      const neededAbilityIds = new Set<string>();
      const neededRuleIds = new Set<string>();

      for (const affixTemplateSet of gameAffixTemplateSets) {
        for (const affix of affixTemplateSet.affix ?? []) {
          if (affix.abilityId) neededAbilityIds.add(affix.abilityId);
          if (affix.targetRule) neededRuleIds.add(affix.targetRule);
        }
      }

      const abilityById = new Map<string, GameAbility>();
      for (const ability of comLinkData.ability ?? []) {
        if (neededAbilityIds.has(ability.id)) {
          abilityById.set(ability.id, ability);
        }
      }

      const targetingRulesById = new Map<string, GameBattleTargetingRule>();
      const neededCategoryIds = new Set<string>();

      for (const battleTargetingRule of comLinkData.battleTargetingRule ?? []) {
        if (neededRuleIds.has(battleTargetingRule.id)) {
          targetingRulesById.set(battleTargetingRule.id, battleTargetingRule);
          for (const category of battleTargetingRule.category?.category ?? []) {
            if (!category.exclude && category.categoryId) {
              neededCategoryIds.add(category.categoryId);
            }
          }
        }
      }

      const categoriesById = new Map<string, GameCategory>();
      for (const c of comLinkData.category ?? []) {
        if (neededCategoryIds.has(c.id)) {
          categoriesById.set(c.id, c);
        }
      }

      // Lokalisierung laden & parsen (unzip: true liefert JSON-Map der Dateien)
      const locStrings = await fetchLocalization(env, latestMeta.latestLocalizationBundleVersion);

      // DatacronSets in dein { [id]: ResolvedDatacronSet }-Format umwandeln
      const datacronSetsById: Record<string, MMDatacronSet> = {};

      for (const gameDatacronSet of gameDatacronSets) {
        if (Number(gameDatacronSet.expirationTimeMs) < now) continue; // Abgelaufene Sets überspringen
        datacronSetsById[String(gameDatacronSet.id)] = {
          id: gameDatacronSet.id,
          displayName:
            cleanLocText(locStrings[gameDatacronSet.displayName]) || gameDatacronSet.displayName,
          expirationTimeMs: Number(gameDatacronSet.expirationTimeMs),
          icon: gameDatacronSet.icon,
        };
      }

      const datacronData: DatacronResponsePayload = {
        version: latestMeta.latestGamedataVersion,
        datacronSet: datacronSetsById,
        datacronTemplate: comLinkData.datacronTemplate ?? [],
        affixes: affixesFromSwgohGG,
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

const onRequestPost: PagesFunction<ComlinkEnvironment> = async (context) => {
  const { request, env } = context;

  // Only handle POST requests
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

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
    let currentVersion = meta?.version;
    const isStale = !meta?.lastCheckedAt || Date.now() - meta.lastCheckedAt > CHECK_INTERVAL_MS;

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
          ...corsHeaders,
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

const onRequestOptions: PagesFunction<ComlinkEnvironment> = async (context) => {
  const { env } = context;
  return new Response(null, {
    status: 204,
    headers: {
      ...corsHeaders,
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
    },
  });
};

export { onRequestPost, onRequestOptions };
