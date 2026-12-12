import { ComlinkEnvironment } from "./ComlinkEnvironment";

async function sha256Hex(data: string): Promise<string> {
  const encoded = new TextEncoder().encode(data);
  const hashBuffer = await crypto.subtle.digest("SHA-256", encoded);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function hmacSha256Hex(secret: string, data: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey(
    "raw",
    enc.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(data));
  return Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function signedPost<T>(
  baseUrl: string,
  path: string,
  bodyObj: unknown,
  env: ComlinkEnvironment,
): Promise<T> {
  const cleanBase = baseUrl.replace(/\/$/, "");
  const bodyStr = JSON.stringify(bodyObj);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (env.ACCESS_KEY && env.SECRET_KEY) {
    const reqTime = String(Date.now());
    const bodyHash = await sha256Hex(bodyStr);
    const stringToSign = `${reqTime}POST${path}${bodyHash}`;
    const signature = await hmacSha256Hex(env.SECRET_KEY, stringToSign);

    headers["X-Date"] = reqTime;
    headers["Authorization"] = `HMAC-SHA256 Credential=${env.ACCESS_KEY},Signature=${signature}`;
  }

  const res = await fetch(`${cleanBase}${path}`, {
    method: "POST",
    headers,
    body: bodyStr,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Request to ${path} failed (${res.status}): ${errText}`);
  }

  return res.json() as Promise<T>;
}

async function callComlink<T>(
  env: ComlinkEnvironment,
  path: string,
  payload: Record<string, unknown> = {},
): Promise<T> {
  const baseUrl = env.COMLINK_URL.replace(/\/$/, "");
  const bodyStr = JSON.stringify({ payload });
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  // HMAC-Signierung anhängen, falls ACCESS_KEY & SECRET_KEY gesetzt sind
  if (env.ACCESS_KEY && env.SECRET_KEY) {
    const reqTime = String(Date.now());
    const bodyHash = await sha256Hex(bodyStr);
    const stringToSign = `${reqTime}POST${path}${bodyHash}`;
    const signature = await hmacSha256Hex(env.SECRET_KEY, stringToSign);

    headers["X-Date"] = reqTime;
    headers["Authorization"] = `HMAC-SHA256 Credential=${env.ACCESS_KEY},Signature=${signature}`;
  }

  const res = await fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers,
    body: bodyStr,
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Comlink ${path} failed (${res.status}): ${errText}`);
  }

  return res.json() as Promise<T>;
}

async function withRetry<T>(fn: () => Promise<T>, retries = 2, delayMs = 3000): Promise<T> {
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      if (i === retries) throw err;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw new Error("Retry failed");
}

function callStats<T>(
  env: ComlinkEnvironment,
  rosterUnit: unknown[],
  flags: string[] = ["calcGP", "gameStyle"],
): Promise<T> {
  if (!env.STATS_URL) {
    throw new Error("STATS_URL is not configured");
  }
  return signedPost<T>(env.STATS_URL, `/api?flags=${flags.join(",")}`, rosterUnit, env);
}

export { callComlink, withRetry, callStats };
