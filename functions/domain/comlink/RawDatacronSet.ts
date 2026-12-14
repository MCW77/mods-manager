import type { RawSetMaterialRef } from "./RawSetMaterialRef";

interface RawDatacronSet {
  id: number;
  displayName: string;
  expirationTimeMs: string | number;
  icon: string;
  tier: unknown[];
  detailPrefab: string;
  setMaterial?: RawSetMaterialRef[];
  focusedTier?: unknown[];
}

export type { RawDatacronSet };
