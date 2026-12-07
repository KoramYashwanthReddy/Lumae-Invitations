import { appConfig } from "@/lib/app-config";
import { getRuntimeConfig } from "@/lib/env";
import { createLogger } from "@/lib/logger";

const logger = createLogger("health");

export async function GET() {
  const runtime = getRuntimeConfig();
  logger.info("Health check requested", {
    environment: runtime.environment,
    version: runtime.version,
  });

  return Response.json({
    ok: true,
    app: appConfig.name,
    version: runtime.version,
    environment: runtime.environment,
    timestamp: new Date().toISOString(),
  });
}
