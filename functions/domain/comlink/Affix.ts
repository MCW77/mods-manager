import { RawAbility } from "./RawAbility";

interface RawAffix {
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

interface RawAffixTemplateSet {
  id: string;
  affix?: RawAffix[];
}

interface ResolvedAffix extends RawAffix {
  name: string;
  description: string;
  targetCategory: string;
  abilityData: RawAbility | null;
}

export type { RawAffixTemplateSet, ResolvedAffix };
