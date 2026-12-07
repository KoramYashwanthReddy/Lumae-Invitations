declare module "cloudflare:workers" {
  export const env: CloudflareEnv;
}

interface CloudflareEnv {
  DB?: D1Database;
  [key: string]: unknown;
}

interface Fetcher {
  fetch(request: Request): Promise<Response>;
}

interface D1Database {
  [key: string]: unknown;
}
