import { ComlinkEnvironment } from "./ComlinkEnvironment";

async function md5Hex(data: string): Promise<string> {
  const encoded = new TextEncoder().encode(data);
  const hashBuffer = await crypto.subtle.digest("MD5", encoded);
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
    const bodyHash = await md5Hex(bodyStr);
    const stringToSign = `${reqTime}POST${path}${bodyHash}`;
    const signature = await hmacSha256Hex(env.SECRET_KEY, stringToSign);

    headers["X-Date"] = reqTime;
    headers["Authorization"] = `HMAC-SHA256 Credential=${env.ACCESS_KEY},Signature=${signature}`;
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);

  let response;
  try {
    response = await fetch(`${cleanBase}${path}`, {
      method: "POST",
      headers,
      body: bodyStr,
      signal: controller.signal,
    });
    // ...
  } finally {
    clearTimeout(timeoutId);
  }

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Request to ${path} failed (${response.status}): ${errText}`);
  }

  return response.json() as Promise<T>;
}

function callComlink<T>(
  env: ComlinkEnvironment,
  path: string,
  payload: Record<string, unknown> = {},
  extraBody: Record<string, unknown> = {},
): Promise<T> {
  if (!env.COMLINK_URL) {
    throw new Error("COMLINK_URL is not configured");
  }
  return signedPost<T>(env.COMLINK_URL, path, { payload, ...extraBody }, env);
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
