import { PlayerSkill } from "./PlayerSkill";

interface PlayerUnit {
  id: string;
  definitionId: string;
  skill?: PlayerSkill[];
}

interface CalculatedPlayerUnit extends PlayerUnit {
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

export type { CalculatedPlayerUnit, PlayerUnit };
