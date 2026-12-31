import { ComlinkEnvironment } from "../../domain/comlink/ComlinkEnvironment";
import { callComlink, withRetry } from "../../domain/comlink/comlinkFetch";
import { itemIds } from "../../domain/comlink/ItemIds";
import type { ResolvedPlayerUnit } from "../../domain/comlink/PlayerData/ResolvedPlayerUnit";
import type { GameSkill } from "../../domain/comlink/GameData/GameSkill";
import type { SkillsAndUnitsGameData } from "../../domain/comlink/GameData/SkillsAndUnitsGameData";
import type { GameUnit } from "../../domain/comlink/GameData/GameUnit";
import type { PlayerData } from "../../domain/comlink/PlayerData/PlayerData";
import type { PlayerUnit } from "../../domain/comlink/PlayerData/PlayerUnit";
import { getMetaData } from "../../domain/comlink/metaData";

interface CachedGameData {
  units: GameUnit[];
  skills: GameSkill[];
}

function toGameData(data: CachedGameData) {
  return {
    units: new Map(data.units.map((unit) => [unit.id, unit])),
    skills: new Map(data.skills.map((skill) => [skill.id, skill])),
  };
}

async function getGameData(
  latestGamedataVersion: string,
  env: ComlinkEnvironment,
  playersRosterUnits: PlayerUnit[],
): Promise<{
  units: Map<string, GameUnit>;
  skills: Map<string, GameSkill>;
}> {
  try {
    console.log("Fetching game data for version:", latestGamedataVersion);
    console.log("Get cached version from KV");
    const cachedVersion = await env.MMU.get("version");
    console.log("Cached version:", cachedVersion);

    if (cachedVersion === latestGamedataVersion) {
      console.log("Cached version matches latest version. Fetching cached game data.");
      const cachedGameData = await env.MMU.get<CachedGameData>("units", { type: "json" });
      console.log("Cached game data retrieved:", cachedGameData ? "Found" : "Not found");
      if (cachedGameData) return toGameData(cachedGameData);
    }

    console.log(
      "Cached version does not match latest version or no cached data found. Fetching new game data.",
    );
    const gameData = await withRetry(() =>
      callComlink<SkillsAndUnitsGameData>(
        env,
        "/data",
        {
          version: latestGamedataVersion,
          includePveUnits: false,
          items: String(Number(itemIds.units) + Number(itemIds.skill)),
        },
        { enums: false },
      ),
    );
    console.log("Fetched game data:");
    gameData.units =
      gameData.units?.filter((unit) => {
        const playerUnit = playersRosterUnits.find(
          (rosterUnit) => rosterUnit.definitionId === unit.id,
        );
        if (!playerUnit) return false;
        return unit.combatType !== 2;
      }) ?? [];

    console.log("Filtered out ships");
    const refreshedGameData: CachedGameData = {
      units: gameData.units ?? [],
      skills: gameData.skill ?? [],
    };
    console.log("Storing refreshed game data in KV");
    await env.MMU.put("units", JSON.stringify(refreshedGameData));
    console.log("Storing latest game data version in KV");
    await env.MMU.put("version", latestGamedataVersion);

    return toGameData(refreshedGameData);
  } catch (error) {
    let errorMessage = "An unknown error occurred while fetching game data:";
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    console.log(errorMessage, error);
    throw new Error("Failed to fetch game data: " + errorMessage, { cause: error });
  }
}

function resolveUnitSkills(
  playerUnit: PlayerUnit,
  skillsById: Map<string, GameSkill>,
): ResolvedPlayerUnit {
  const omis: string[] = [];
  const zetas: string[] = [];
  for (const skill of playerUnit.skill ?? []) {
    const skillData = skillsById.get(skill.id);
    if (!skillData) continue;

    const zetaTier = skillData.tier?.findIndex((tier) => tier.isZetaTier) ?? -1;
    const omicronTier = skillData.tier?.findIndex((tier) => tier.isOmicronTier) ?? -1;
    if (zetaTier >= 0 && skill.tier >= zetaTier) {
      zetas.push(skillData.abilityReference);
    }
    if (omicronTier >= 0 && skill.tier >= omicronTier) {
      omis.push(skillData.abilityReference);
    }
  }

  return {
    baseId: playerUnit.definitionId.split(":")[0],
    omis: omis.length > 0 ? omis : null,
    zetas: zetas.length > 0 ? zetas : null,
  };
}

const corsHeaders = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const onRequestPost: PagesFunction<ComlinkEnvironment> = async (context) => {
  const { request, env, params } = context;

  console.log("Received request for allyCode:", params.allyCode);
  // 1. CORS / Origin-Check (Blockiert fremde Webseiten)
  const origin = request.headers.get("Origin");
  if (origin && origin !== env.ALLOWED_ORIGIN) {
    return new Response(JSON.stringify({ error: "Unauthorized origin" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 2. Input-Validierung (Ally-Code muss exakt 9 Ziffern haben)
  const allyCode = String(params.allyCode || "").replace(/-/g, "");
  if (!/^\d{9}$/.test(allyCode)) {
    return new Response(JSON.stringify({ error: "Invalid allyCode" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }
  console.log("Valid allyCode:", allyCode);
  // 3. Cloudflare Edge-Cache prüfen (schont dein Railway $1-Budget)
  const cache = await caches.open("swgoh-player-cache");
  const cacheKey = new Request(request.url, request);
  let cachedResponse = await cache.match(cacheKey);
  if (cachedResponse) {
    console.log("Returning cached response:");
    return cachedResponse;
  }
  console.log("No cached response found:");

  try {
    const playerData = await withRetry(() => callComlink<PlayerData>(env, "/player", { allyCode }));
    console.log("Fetched player data:", playerData.name);
    const metaData = await getMetaData(env);
    console.log("Fetched meta data:", metaData.latestGamedataVersion);
    const gameData = await getGameData(metaData.latestGamedataVersion, env, playerData.rosterUnit);
    console.log("Gamedata retrieved");
    playerData.rosterUnit = playerData.rosterUnit.filter((unit) => {
      const gameUnit = gameData.units.get(unit.definitionId);
      if (gameUnit === undefined) return false;
      return gameUnit.combatType !== 2;
    });
    console.log("Filtered roster:");
    const units = playerData.rosterUnit.map((unit) => {
      return resolveUnitSkills(unit, gameData.skills);
    });
    console.log("Resolved unit skills:", units[0].baseId);
    const unitDataByBaseId = new Map(units.map((unit) => [unit.baseId, unit]));
    const roster = playerData.rosterUnit.map((unit) => {
      const baseId = unit.definitionId.split(":")[0];
      const unitData = unitDataByBaseId.get(baseId);
      return {
        baseId,
        zetas: unitData?.zetas ?? null,
        omis: unitData?.omis ?? null,
      };
    });
    console.log("Sending response:");

    // 6. Antwort für 10 Minuten (600 Sekunden) im Cloudflare-Cache speichern
    const response = new Response(
      JSON.stringify({
        name: playerData.name,
        allyCode: playerData.allyCode,
        guildName: playerData.guildName,
        roster,
        datacrons: playerData.datacron,
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=600",
          "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
        },
      },
    );

    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (err) {
    let errorMessage = "Error message not available";
    if (err instanceof Error) {
      errorMessage = err.message;
    }
    console.error("Error fetching SWGOH data for allyCode:", allyCode, errorMessage);
    return new Response(
      JSON.stringify({ error: "Failed to fetch SWGOH data", details: errorMessage }),
      {
        status: 502,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
};

const onRequestOptions: PagesFunction<ComlinkEnvironment> = async (context) => {
  const { env } = context;
  console.log("Received OPTIONS request");
  return new Response(null, {
    status: 204,
    headers: {
      ...corsHeaders,
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
    },
  });
};

export { onRequestPost, onRequestOptions };
