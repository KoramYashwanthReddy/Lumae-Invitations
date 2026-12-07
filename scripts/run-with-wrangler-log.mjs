import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const [, , command, ...args] = process.argv;

if (!command) {
  console.error("Usage: node scripts/run-with-wrangler-log.mjs <command> [args...]");
  process.exit(1);
}

const env = {
  ...process.env,
  WRANGLER_LOG_PATH: ".wrangler/wrangler.log",
};

function resolveScript(commandName) {
  if (commandName === "vite") {
    return resolve("node_modules", "vite", "bin", "vite.js");
  }

  if (commandName === "vinext") {
    return resolve("node_modules", "vinext", "dist", "cli.js");
  }

  return null;
}

const scriptPath = resolveScript(command);

if (scriptPath) {
  if (!existsSync(scriptPath)) {
    console.error(`Unable to find local executable: ${scriptPath}`);
    process.exit(1);
  }

  const child = spawn(process.execPath, [scriptPath, ...args], {
    stdio: "inherit",
    env,
  });

  const forwardSignal = (signal) => {
    if (!child.killed) {
      child.kill(signal);
    }
  };

  process.on("SIGINT", () => forwardSignal("SIGINT"));
  process.on("SIGTERM", () => forwardSignal("SIGTERM"));

  child.on("exit", (code, signal) => {
    if (signal) {
      process.kill(process.pid, signal);
      return;
    }

    process.exit(code ?? 0);
  });
} else {
  const binName = process.platform === "win32" ? `${command}.cmd` : command;
  const binPath = resolve("node_modules", ".bin", binName);

  if (!existsSync(binPath)) {
    console.error(`Unable to find local executable: ${binPath}`);
    process.exit(1);
  }

  const child = spawn(binPath, args, {
    stdio: "inherit",
    env,
    shell: process.platform === "win32",
  });

  const forwardSignal = (signal) => {
    if (!child.killed) {
      child.kill(signal);
    }
  };

  process.on("SIGINT", () => forwardSignal("SIGINT"));
  process.on("SIGTERM", () => forwardSignal("SIGTERM"));

  child.on("exit", (code, signal) => {
    if (signal) {
      process.kill(process.pid, signal);
      return;
    }

    process.exit(code ?? 0);
  });
}
