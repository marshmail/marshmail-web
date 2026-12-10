import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

/** Ports of the dev stack: MARSHMAIL_DEV_* from the environment or from `marshmail/.env`. */
function devPorts(marshmailDir: string): Record<string, string> {
  const out: Record<string, string> = {};
  const file = resolve(marshmailDir, ".env");
  if (existsSync(file)) {
    for (const line of readFileSync(file, "utf8").split(/\r?\n/)) {
      const m = /^\s*(MARSHMAIL_DEV_\w+)\s*=\s*(\S+)/.exec(line);
      if (m) out[m[1]!] = m[2]!;
    }
  }
  for (const [k, v] of Object.entries(process.env))
    if (k.startsWith("MARSHMAIL_DEV_") && v) out[k] = v;
  return out;
}

export function e2eEnv() {
  const marshmailDir = resolve(
    process.env.MARSHMAIL_DIR ?? resolve(import.meta.dirname, "../../../marshmail"),
  );
  const ports = devPorts(marshmailDir);
  const webPort = Number(process.env.MARSHMAIL_E2E_WEB_PORT ?? 5180);
  return {
    marshmailDir,
    composeFile: resolve(marshmailDir, "docker-compose.dev.yml"),
    webPort,
    webUrl: process.env.MARSHMAIL_E2E_WEB_URL ?? `http://localhost:${webPort}`,
    apiUrl:
      process.env.MARSHMAIL_E2E_API ??
      `http://localhost:${ports.MARSHMAIL_DEV_SERVER_PORT ?? 8080}`,
    imapHost: process.env.MARSHMAIL_E2E_IMAP_HOST ?? "localhost",
    imapPort: Number(ports.MARSHMAIL_DEV_IMAP_PORT ?? 1143),
    /** MARSHMAIL_UNDO_WINDOW of the stack (compose default 10s). */
    undoWindowMs: Number((process.env.MARSHMAIL_UNDO_WINDOW ?? "10s").replace(/s$/, "")) * 1000,
  };
}

/** Dev mailboxes (marshmail/scripts/dev-up.sh). */
export const accounts = {
  dev1: { email: "dev1@marshmail.test", password: "devpass1" },
  dev2: { email: "dev2@marshmail.test", password: "devpass2" },
  dev3: { email: "dev3@marshmail.test", password: "devpass3" },
} as const;

export type DevAccount = (typeof accounts)[keyof typeof accounts];
