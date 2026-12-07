import { appConfig } from "./app-config";

export type RuntimeEnvironment = "development" | "test" | "preview" | "production";

export type RuntimeConfig = {
  environment: RuntimeEnvironment;
  version: string;
  supportEmail: string;
  appName: string;
};

export function getRuntimeConfig(): RuntimeConfig {
  return {
    environment: getRuntimeEnvironment(),
    version: appConfig.version,
    supportEmail: appConfig.supportEmail,
    appName: appConfig.name,
  };
}

export function getRuntimeEnvironment(): RuntimeEnvironment {
  const mode = process.env.NODE_ENV;

  if (mode === "development" || mode === "test" || mode === "production") {
    return mode;
  }

  return "preview";
}
