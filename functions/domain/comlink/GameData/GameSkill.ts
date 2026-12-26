interface GameSkill {
  id: string;
  nameKey?: string;
  isZeta?: boolean;
  omicronMode?: number | string;
  tier?: { isZetaTier?: boolean; isOmicronTier?: boolean }[];
}

export type { GameSkill };
