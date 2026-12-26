interface RuleCategoryEntry {
  categoryId: string;
  exclude?: boolean;
}

interface GameBattleTargetingRule {
  id: string;
  category?: {
    category?: RuleCategoryEntry[];
  };
}

export type { GameBattleTargetingRule };
