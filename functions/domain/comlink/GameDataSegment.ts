import { RawAffixTemplateSet } from "./Affix";
import { BattleTargetingRule } from "./BattleTargetingRule";
import { Category } from "./Category";
import { RawAbility } from "./RawAbility";

interface GameDataSegment {
  datacronSet?: unknown[];
  datacronTemplate?: unknown[];
  datacronAffixTemplateSet?: RawAffixTemplateSet[];
  ability?: RawAbility[];
  battleTargetingRule?: BattleTargetingRule[];
  category?: Category[];
}

export type { GameDataSegment };
