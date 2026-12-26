import { ComlinkEnvironment } from "../../domain/comlink/ComlinkEnvironment";
import { callComlink, callStats, withRetry } from "../../domain/comlink/comlinkFetch";

interface PlayerResponse {
  name: string;
  allyCode: string;
  guildName?: string;
  rosterUnit: unknown[];
  datacron?: unknown;
}

const corsHeaders = {
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const onRequestPost: PagesFunction<ComlinkEnvironment> = async (context) => {
  const { request, env, params } = context;

  // 1. CORS / Origin-Check (Blockiert fremde Webseiten)
  const origin = request.headers.get("Origin");
  if (origin && origin !== env.ALLOWED_ORIGIN) {
    return new Response(JSON.stringify({ error: "Unauthorized origin" }), {
      status: 403,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 2. Input-Validierung (Ally-Code muss exakt 9 Ziffern haben)
  const allyCode = String(params.allyCode || "").replace(/-/g, "");
  if (!/^\d{9}$/.test(allyCode)) {
    return new Response(JSON.stringify({ error: "Invalid allyCode" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  // 3. Cloudflare Edge-Cache prüfen (schont dein Railway $1-Budget)
  const cache = await caches.open("swgoh-player-cache");
  const cacheKey = new Request(request.url, request);
  let cachedResponse = await cache.match(cacheKey);
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    const playerData = await withRetry(() =>
      callComlink<PlayerResponse>(env, "/player", { allyCode }),
    );

    const calculatedRoster = await withRetry(() =>
      callStats<unknown[]>(env, playerData.rosterUnit),
    );

    // 6. Antwort für 10 Minuten (600 Sekunden) im Cloudflare-Cache speichern
    const response = new Response(
      JSON.stringify({
        name: playerData.name,
        allyCode: playerData.allyCode,
        guildName: playerData.guildName,
        roster: calculatedRoster,
        datacron: playerData.datacron,
      }),
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "public, max-age=600",
          "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
        },
      },
    );

    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (err) {
    let errorMessage = "Error message not available";
    if (err instanceof Error) {
      errorMessage = err.message;
    }

    return new Response(
      JSON.stringify({ error: "Failed to fetch SWGOH data", details: errorMessage }),
      {
        status: 502,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
};

const onRequestOptions: PagesFunction<ComlinkEnvironment> = async (context) => {
  const { env } = context;
  return new Response(null, {
    status: 204,
    headers: {
      ...corsHeaders,
      "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
    },
  });
};

export { onRequestPost, onRequestOptions };
