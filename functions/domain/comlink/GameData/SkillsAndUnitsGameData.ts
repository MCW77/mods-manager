import type { GameSkill } from "./GameSkill";
import type { GameUnit } from "./GameUnit";

interface SkillsAndUnitsGameData {
  skill?: GameSkill[];
  unit?: GameUnit[];
}

export type { SkillsAndUnitsGameData };
