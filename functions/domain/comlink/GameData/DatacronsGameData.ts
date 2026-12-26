import { GameBattleTargetingRule } from "./GameBattleTargetingRule";
import { GameCategory } from "./GameCategory";
import { GameAbility } from "./GameAbility";
import { GameDatacronSet } from "./GameDatacronSet";

interface GameAffix {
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

interface GameAffixTemplateSet {
  id: string;
  affix?: GameAffix[];
}

interface DatacronsGameData {
  datacronSet?: GameDatacronSet[];
  datacronTemplate?: unknown[];
  datacronAffixTemplateSet?: GameAffixTemplateSet[];
  ability?: GameAbility[];
  battleTargetingRule?: GameBattleTargetingRule[];
  category?: GameCategory[];
}

export type { DatacronsGameData };
