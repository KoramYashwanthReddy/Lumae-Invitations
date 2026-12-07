import { getRuntimeEnvironment } from "./env";

type LogLevel = "debug" | "info" | "warn" | "error";

type LogContext = Record<string, unknown>;

function writeLog(level: LogLevel, scope: string, message: string, context?: LogContext) {
  const payload = {
    scope,
    message,
    context,
    timestamp: new Date().toISOString(),
    environment: getRuntimeEnvironment(),
  };

  if (level === "error") {
    console.error(JSON.stringify(payload));
    return;
  }

  if (level === "warn") {
    console.warn(JSON.stringify(payload));
    return;
  }

  if (level === "debug" && process.env.NODE_ENV === "production") {
    return;
  }

  console.log(JSON.stringify(payload));
}

export function createLogger(scope: string) {
  return {
    debug(message: string, context?: LogContext) {
      writeLog("debug", scope, message, context);
    },
    info(message: string, context?: LogContext) {
      writeLog("info", scope, message, context);
    },
    warn(message: string, context?: LogContext) {
      writeLog("warn", scope, message, context);
    },
    error(message: string, context?: LogContext) {
      writeLog("error", scope, message, context);
    },
  };
}
