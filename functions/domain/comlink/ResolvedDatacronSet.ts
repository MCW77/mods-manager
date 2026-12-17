import { ResolvedSetMaterial } from "./ResolvedSetMaterial";

interface ResolvedDatacronSet {
  id: number;
  displayName: string;
  expirationTimeMs: number;
  icon: string;
  setMaterials: Record<string, ResolvedSetMaterial>;
}

export type { ResolvedDatacronSet };
