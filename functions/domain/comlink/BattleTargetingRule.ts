interface RuleCategoryEntry {
  categoryId: string;
  exclude?: boolean;
}

interface BattleTargetingRule {
  id: string;
  category?: {
    category?: RuleCategoryEntry[];
  };
}

export type { BattleTargetingRule };
