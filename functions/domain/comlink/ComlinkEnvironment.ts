interface ComlinkEnvironment {
  MMDC: KVNamespace;
  MMU: KVNamespace;
  COMLINK_URL: string;
  STATS_URL: string;
  ACCESS_KEY?: string;
  SECRET_KEY?: string;
  ALLOWED_ORIGIN?: string;
  SWGOHGG_APIKEY: string;
}

export type { ComlinkEnvironment };
