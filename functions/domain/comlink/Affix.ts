import { RawAbility } from "./RawAbility";

interface GGAffixTemplate {
  ability_id: string;
  target_rule_id: string;
  stat_type: number;
  stat_value_min: number;
  stat_value_max: number;
  min_tier: number;
  max_tier: number;
  scope_icon: string;
  scope_target_name: string;
  ability_description: string;
  short_description: string;
}
interface GGAffix {
  base_id: string;
  affix_templates: GGAffixTemplate[];
}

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

interface MMAffixAbility {
  abilityId: string;
  targetRule: string;
  scopeIcon: string;
  fullText: string;
  shortText: string;
  targetCategory: string;
  targetCharacter: string;
}

type MMAffixes = Record<string, MMAffixAbility[]>;

export type { GGAffix, MMAffixes, RawAffixTemplateSet, ResolvedAffix };
