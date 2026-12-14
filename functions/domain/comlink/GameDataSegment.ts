import { RawAffixTemplateSet } from "./Affix";
import { BattleTargetingRule } from "./BattleTargetingRule";
import { Category } from "./Category";
import { RawAbility } from "./RawAbility";
import { RawDatacronSet } from "./RawDatacronSet";
import { RawMaterial } from "./RawMaterial";

interface GameDataSegment {
  datacronSet?: RawDatacronSet[];
  datacronTemplate?: unknown[];
  datacronAffixTemplateSet?: RawAffixTemplateSet[];
  ability?: RawAbility[];
  battleTargetingRule?: BattleTargetingRule[];
  category?: Category[];
  material?: RawMaterial[];
}

export type { GameDataSegment };
