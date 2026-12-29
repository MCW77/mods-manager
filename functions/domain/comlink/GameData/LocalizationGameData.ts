import { ComlinkEnvironment } from "../ComlinkEnvironment";
import { callComlink, withRetry } from "../comlinkFetch";

type Localization = Record<string, string>;
let cachedLocalization: Localization | null = null;
let cachedVersion: string = "";
function parseLocalization(rawLoc: unknown): Record<string, string> {
  if (typeof rawLoc === "object" && rawLoc !== null) {
    return rawLoc as Record<string, string>;
  }
  if (typeof rawLoc !== "string") return {};

  const map: Record<string, string> = {};
  for (const line of rawLoc.split("\n")) {
    if (!line || line.startsWith("#")) continue;
    const separatorIndex = line.indexOf("|");
    if (separatorIndex > 0) {
      map[line.slice(0, separatorIndex).trim()] = line.slice(separatorIndex + 1).trim();
    }
  }
  return map;
}

async function fetchLocalizationBundle(
  version: string,
  env: ComlinkEnvironment,
): Promise<Record<string, unknown>> {
  try {
    const localizationBundle = await withRetry(() =>
      callComlink<Record<string, unknown>>(
        env,
        "/localization",
        { id: `${version}:ENG_US` },
        { unzip: true },
      ),
    );

    return localizationBundle;
  } catch (error) {
    let errorMessage = "Unknown error";
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    throw new Error(`Failed to fetch localization for version ${version}: ${errorMessage}`, {
      cause: error,
    });
  }
}

async function getLocalization(
  version: string,
  env: ComlinkEnvironment,
): Promise<Record<string, string>> {
  try {
    if (cachedLocalization && cachedVersion === version) {
      return cachedLocalization;
    }
    const storedVersion = await env.MMLOCALIZATION.get("version");

    if (storedVersion === version) {
      cachedLocalization = await env.MMLOCALIZATION.get<Localization>("localization", {
        type: "json",
      });
      if (cachedLocalization) {
        cachedVersion = version;
        return cachedLocalization;
      }
    }

    const localizationBundle = await fetchLocalizationBundle(version, env);
    if (!localizationBundle) {
      throw new Error(`Localization bundle for version ${version} is empty or undefined`);
    }
    const localization: Record<string, string> = parseLocalization(
      localizationBundle["Loc_ENG_US.txt"],
    );
    await env.MMLOCALIZATION.put("version", version);
    await env.MMLOCALIZATION.put("localization", JSON.stringify(localization));
    cachedLocalization = localization;
    cachedVersion = version;

    return localization;
  } catch (error) {
    let errorMessage = "Unknown error";
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    throw new Error(`Failed to get localization for version ${version}: ${errorMessage}`, {
      cause: error,
    });
  }
}

export { getLocalization };
