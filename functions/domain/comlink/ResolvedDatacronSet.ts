import { RawSetMaterialRef } from "./RawSetMaterialRef";
import { ResolvedSetMaterial } from "./ResolvedSetMaterial";

interface ResolvedDatacronSet {
  id: number;
  displayName: string;
  expirationTimeMs: number;
  icon: string;
  tier: unknown[];
  detailPrefab: string;
  setMaterial: RawSetMaterialRef[];
  focusedTier: unknown[];
  setMaterials: Record<string, ResolvedSetMaterial>;
}

export type { ResolvedDatacronSet };
