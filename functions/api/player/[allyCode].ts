import { ComlinkEnvironment } from "../../domain/comlink/ComlinkEnvironment";
import { callComlink, callStats, withRetry } from "../../domain/comlink/comlinkFetch";
import { itemIds } from "../../domain/comlink/ItemIds";

interface RosterSkill {
  id: string;
  tier: number;
}

interface RosterUnit {
  id: string;
  definitionId: string;
  skill?: RosterSkill[];
}

interface PlayerResponse {
  name: string;
  allyCode: string;
  guildName?: string;
  rosterUnit: RosterUnit[];
  datacron?: unknown;
}

interface CalculatedRoster extends RosterUnit {
  currentLevel: number;
  currentRarity: number;
  currentTier: number;
  currentXp: number;
  equipment: string[];
  equippedStatMod: unknown[];
  equippedStatModId: string[];
  gp: number;
  promotionRecipeReference: string;
  purchasedAbilityId: string[];
  relic: { currentTier: number } | null;
  stats: { final: Record<string, number> };
  unitStat: unknown;
}

interface GameUnit {
  id: string;
  combatType: number;
  skillReference?: { skillId: string }[];
}

interface GameSkill {
  id: string;
  nameKey?: string;
  isZeta?: boolean;
  omicronMode?: number | string;
  tier?: { isZetaTier?: boolean; isOmicronTier?: boolean }[];
}

interface PlayerGameData {
  unit?: GameUnit[];
  skill?: GameSkill[];
}

interface ResolvedSkill {
  id: string;
  isZeta: boolean;
  tier: number;
  tiers: number;
  omicronArea: string | null;
}

interface ResolvedUnit {
  baseId: string;
  cqOmiCount: number;
  gacOmiCount: number;
  omiCount: number;
  omis: string[] | null;
  skills: ResolvedSkill[];
  tbOmiCount: number;
  twOmiCount: number;
  zetaCount: number;
  zetas: string[] | null;
}

interface ResolvedUnitSummary {
  zetaCount: number;
  omiCount: number;
  twOmiCount: number;
  gacOmiCount: number;
  tbOmiCount: number;
  cqOmiCount: number;
}

const omicronAreaByMode: Record<string, string> = {
  "1": "All",
  "2": "PvE",
  "3": "PvP",
  "4": "Guild Raid",
  "5": "Territory Battle",
  "6": "Territory Battle",
  "7": "Territory Battle",
  "8": "Territory War",
  "9": "Grand Arena",
  "10": "War",
  "11": "Conquest",
  "12": "Galactic Challenge",
  "13": "PvE Event",
  "14": "Grand Arena 3v3",
  "15": "Grand Arena 5v5",
  "16": "Galactic Challenge 3v3",
  "17": "Galactic Challenge 5v5",
  ALL_OMICRON: "All",
  PVE_OMICRON: "PvE",
  PVP_OMICRON: "PvP",
  GUILD_RAID_OMICRON: "Guild Raid",
  TERRITORY_STRIKE_OMICRON: "Territory Battle",
  TERRITORY_COVERT_OMICRON: "Territory Battle",
  TERRITORY_BATTLE_BOTH_OMICRON: "Territory Battle",
  TERRITORY_WAR_OMICRON: "Territory War",
  TERRITORY_TOURNAMENT_OMICRON: "Grand Arena",
  WAR_OMICRON: "War",
  CONQUEST_OMICRON: "Conquest",
  GALACTIC_CHALLENGE_OMICRON: "Galactic Challenge",
  PVE_EVENT_OMICRON: "PvE Event",
  TERRITORY_TOURNAMENT_3_OMICRON: "Grand Arena 3v3",
  TERRITORY_TOURNAMENT_5_OMICRON: "Grand Arena 5v5",
  GALACTIC_CHALLENGE_3_OMICRON: "Galactic Challenge 3v3",
  GALACTIC_CHALLENGE_5_OMICRON: "Galactic Challenge 5v5",
};

function getOmicronArea(omicronMode?: number | string): string | null {
  if (
    omicronMode === undefined ||
    omicronMode === 0 ||
    omicronMode === "0" ||
    omicronMode === "OmicronMode_DEFAULT"
  ) {
    return null;
  }
  const mode = String(omicronMode);
  return omicronAreaByMode[mode] ?? mode;
}

function parseLocalization(rawLoc: unknown): Record<string, string> {
  if (typeof rawLoc === "object" && rawLoc !== null) {
    return rawLoc as Record<string, string>;
  }
  if (typeof rawLoc !== "string") return {};

  const map: Record<string, string> = {};
  for (const line of rawLoc.split("\n")) {
    if (!line || line.startsWith("#")) continue;
    const separatorIndex = line.indexOf("|");
    if (separatorIndex > 0) {
      map[line.slice(0, separatorIndex).trim()] = line.slice(separatorIndex + 1).trim();
    }
  }
  return map;
}

async function getPlayerGameData(env: ComlinkEnvironment): Promise<{
  units: Map<string, GameUnit>;
  skills: Map<string, GameSkill>;
  localization: Record<string, string>;
}> {
  const metadata = await withRetry(() =>
    callComlink<{
      latestGamedataVersion: string;
      latestLocalizationBundleVersion: string;
    }>(env, "/metadata"),
  );
  const gameData = await withRetry(() =>
    callComlink<PlayerGameData>(env, "/data", {
      version: metadata.latestGamedataVersion,
      items: String(Number(itemIds.units) + Number(itemIds.skill)),
    }),
  );
  const localizationBundle = await withRetry(() =>
    callComlink<Record<string, unknown>>(
      env,
      "/localization",
      { id: `${metadata.latestLocalizationBundleVersion}:ENG_US` },
      { unzip: true },
    ),
  );

  return {
    units: new Map((gameData.unit ?? []).map((unit) => [unit.id, unit])),
    skills: new Map((gameData.skill ?? []).map((skill) => [skill.id, skill])),
    localization: parseLocalization(localizationBundle["Loc_ENG_US.txt"]),
  };
}

function resolveUnitSkills(
  unit: RosterUnit,
  unitDefinition: GameUnit | undefined,
  skillsById: Map<string, GameSkill>,
  localization: Record<string, string>,
): ResolvedUnit {
  const rosterTiers = new Map((unit.skill ?? []).map((skill) => [skill.id, skill.tier]));
  const abilities = (unitDefinition?.skillReference ?? []).flatMap(({ skillId }) => {
    const skill = skillsById.get(skillId);
    if (!skill) return [];

    const isZeta = skill.isZeta === true;
    const omicronArea = getOmicronArea(skill.omicronMode);
    const zetaTier = skill.tier?.findIndex((tier) => tier.isZetaTier) ?? -1;
    const omicronTier = skill.tier?.findIndex((tier) => tier.isOmicronTier) ?? -1;
    const currentTier = rosterTiers.get(skillId) ?? 1;

    return [
      {
        skill: {
          id: skillId,
          isZeta,
          tier: currentTier,
          tiers: (skill.tier?.length ?? 0) + 1,
          omicronArea,
        },
        name: skill.nameKey ? localization[skill.nameKey] || skill.nameKey : skillId,
        hasZeta: isZeta && zetaTier >= 0 && currentTier >= zetaTier + 1,
        hasOmicron: omicronArea !== null && omicronTier >= 0 && currentTier >= omicronTier + 1,
        omicronArea,
      },
    ];
  });

  const zetas = abilities.filter(({ hasZeta }) => hasZeta).map(({ name }) => name);
  const omis = abilities.filter(({ hasOmicron }) => hasOmicron).map(({ name }) => name);
  const countOmicronsInArea = (area: string) =>
    abilities.filter(({ hasOmicron, omicronArea }) => hasOmicron && omicronArea === area).length;

  return {
    baseId: unit.definitionId.split(":")[0],
    cqOmiCount: countOmicronsInArea("Conquest"),
    gacOmiCount: abilities.filter(
      ({ hasOmicron, omicronArea }) => hasOmicron && omicronArea?.startsWith("Grand Arena"),
    ).length,
    omiCount: omis.length,
    omis: omis.length > 0 ? omis : null,
    skills: abilities.map(({ skill }) => skill),
    tbOmiCount: countOmicronsInArea("Territory Battle"),
    twOmiCount: countOmicronsInArea("Territory War"),
    zetaCount: zetas.length,
    zetas: zetas.length > 0 ? zetas : null,
  };
}

const corsHeaders = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const onRequestPost: PagesFunction<ComlinkEnvironment> = async (context) => {
  const { request, env, params } = context;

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

  // 3. Cloudflare Edge-Cache prüfen (schont dein Railway $1-Budget)
  const cache = await caches.open("swgoh-player-cache");
  const cacheKey = new Request(request.url, request);
  let cachedResponse = await cache.match(cacheKey);
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const playerData = await withRetry(() =>
      callComlink<PlayerResponse>(env, "/player", { allyCode }),
    );

    const playerGameData = await getPlayerGameData(env);
    const characterRoster = playerData.rosterUnit.filter((unit) => {
      const baseId = unit.definitionId.split(":")[0];
      return playerGameData.units.get(baseId)?.combatType !== 2;
    });

    const units = characterRoster.map((unit) => {
      const baseId = unit.definitionId.split(":")[0];
      return resolveUnitSkills(
        unit,
        playerGameData.units.get(baseId),
        playerGameData.skills,
        playerGameData.localization,
      );
    });
    const unitSummary = units.reduce<ResolvedUnitSummary>(
      (summary, unit) => ({
        zetaCount: summary.zetaCount + unit.zetaCount,
        omiCount: summary.omiCount + unit.omiCount,
        twOmiCount: summary.twOmiCount + unit.twOmiCount,
        gacOmiCount: summary.gacOmiCount + unit.gacOmiCount,
        tbOmiCount: summary.tbOmiCount + unit.tbOmiCount,
        cqOmiCount: summary.cqOmiCount + unit.cqOmiCount,
      }),
      { zetaCount: 0, omiCount: 0, twOmiCount: 0, gacOmiCount: 0, tbOmiCount: 0, cqOmiCount: 0 },
    );

    const unitDataByBaseId = new Map(units.map((unit) => [unit.baseId, unit]));
    const calculatedRoster = await withRetry(() =>
      callStats<CalculatedRoster[]>(env, characterRoster),
    );
    const roster = calculatedRoster.map((unit) => {
      const baseId = unit.definitionId.split(":")[0];
      const unitData = unitDataByBaseId.get(baseId);
      return unitData ? { ...unit, ...unitData } : unit;
    });

    // 6. Antwort für 10 Minuten (600 Sekunden) im Cloudflare-Cache speichern
    const response = new Response(
      JSON.stringify({
        name: playerData.name,
        allyCode: playerData.allyCode,
        guildName: playerData.guildName,
        roster,
        summary: unitSummary,
        datacron: playerData.datacron,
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
  return new Response(null, {
    status: 204,
    headers: {
      ...corsHeaders,
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
    },
  });
};

export { onRequestPost, onRequestOptions };
