import type { GameSkill } from "./GameSkill";
import type { GameUnit } from "./GameUnit";

interface SkillsAndUnitsGameData {
  skill?: GameSkill[];
  units?: GameUnit[];
}

export type { SkillsAndUnitsGameData };
