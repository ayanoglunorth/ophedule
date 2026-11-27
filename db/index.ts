import { env } from "cloudflare:workers";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "./schema";

export function getDb() {
  if (!env.DB) {
    throw new Error(
      "Cloudflare D1 binding `DB` is unavailable. Check the `d1_databases` entry in vite.config.ts (local) or your wrangler config (deployed)."
    );
  }

  return drizzle(env.DB, { schema });
}
