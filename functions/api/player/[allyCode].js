import ComlinkStub from "@swgoh-utils/comlink";

async function withRetry(fn, retries = 2, delayMs = 3000) {
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries) throw err;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
}

export async function onRequestGet(context) {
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
  const cache = caches.default;
  const cacheKey = new Request(request.url, request);
  let cachedResponse = await cache.match(cacheKey);
  if (cachedResponse) {
    return cachedResponse;
  }

  try {
    // 4. Comlink-Client mit deinen verschlüsselten Secrets initialisieren
    const client = new ComlinkStub({
      url: env.COMLINK_URL,
      statsUrl: env.STATS_URL,
      accessKey: env.ACCESS_KEY,
      secretKey: env.SECRET_KEY,
      compression: true,
    });

    // 5. Spielerdaten live abrufen und Stats über swgoh-stats berechnen lassen
    const playerData = await withRetry(() => client.getPlayer({ allyCode }));
    const calculatedRoster = await withRetry(() => client.calcRosterStats(playerData.rosterUnit));

    const responseBody = JSON.stringify({
      name: playerData.name,
      allyCode: playerData.allyCode,
      guildName: playerData.guildName,
      roster: calculatedRoster,
    });

    // 6. Antwort für 10 Minuten (600 Sekunden) im Cloudflare-Cache speichern
    const response = new Response(responseBody, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=600",
        "Access-Control-Allow-Origin": env.ALLOWED_ORIGIN || "*",
      },
    });

    context.waitUntil(cache.put(cacheKey, response.clone()));
    return response;
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Failed to fetch SWGOH data", details: err.message }),
      {
        status: 502,
        headers: { "Content-Type": "application/json" },
      },
    );
  }
}
