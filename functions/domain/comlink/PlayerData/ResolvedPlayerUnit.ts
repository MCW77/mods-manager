interface ResolvedSkill {
  id: string;
  isZeta: boolean;
  tier: number;
  tiers: number;
  omicronArea: string | null;
}

interface ResolvedPlayerUnit {
  baseId: string;
  cqOmiCount: number;
  gacOmiCount: number;
  omiCount: number;
  omis: string[] | null;
  skills: ResolvedSkill[];
  tbOmiCount: number;
  twOmiCount: number;
  zetaCount: number;
  zetas: string[] | null;
}

export type { ResolvedPlayerUnit };
