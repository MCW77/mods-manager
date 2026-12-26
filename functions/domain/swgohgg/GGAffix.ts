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

export type { GGAffix };
