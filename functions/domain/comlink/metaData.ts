import { ComlinkEnvironment } from "./ComlinkEnvironment";
import { callComlink, withRetry } from "./comlinkFetch";

async function getMetaData(env: ComlinkEnvironment): Promise<{
  latestGamedataVersion: string;
  latestLocalizationBundleVersion: string;
}> {
  try {
    const metadata = await withRetry(() =>
      callComlink<{
        latestGamedataVersion: string;
        latestLocalizationBundleVersion: string;
      }>(env, "/metadata"),
    );
    return metadata;
  } catch (error) {
    let errorMessage = "Unknown error";
    if (error instanceof Error) {
      errorMessage = error.message;
    }

    throw new Error(`Failed to fetch metadata: ${errorMessage}`, { cause: error });
  }
}

export { getMetaData };
