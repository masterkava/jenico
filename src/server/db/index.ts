import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle, type BetterSQLite3Database } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { count } from "drizzle-orm";
import * as schema from "./schema";
import { config } from "../config";
import { seedDatabase } from "../seed/seed";

export type DB = BetterSQLite3Database<typeof schema>;

// One connection per server process. Kept on globalThis so dev hot reloads reuse it.
const g = globalThis as unknown as { __jmDb?: DB };

function open(): DB {
  const file = path.resolve(config.databaseFile);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const sqlite = new Database(file);
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  const db = drizzle(sqlite, { schema });
  migrate(db, { migrationsFolder: path.resolve("drizzle") });
  const [{ n }] = db.select({ n: count() }).from(schema.categories).all();
  if (n === 0) seedDatabase(db);
  return db;
}

export function getDb(): DB {
  return (g.__jmDb ??= open());
}

export { schema };
