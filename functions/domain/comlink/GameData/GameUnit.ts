interface GameUnit {
  id: string;
  combatType: number;
  skillReference?: { skillId: string }[];
}

export type { GameUnit };
