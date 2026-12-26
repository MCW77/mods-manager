interface GameSetMaterialRef {
  materialId: string;
  quantityPerDustGrant: number;
  dustGrantRecipeId: string;
}

interface GameDatacronSet {
  id: number;
  displayName: string;
  expirationTimeMs: string;
  icon: string;
  tier: unknown[];
  detailPrefab: string;
  setMaterial?: GameSetMaterialRef[];
  focusedTier?: unknown[];
}

export type { GameDatacronSet };
