import fs from "node:fs";
import path from "node:path";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import { count } from "drizzle-orm";
import * as schema from "./schema";
import { config } from "../config";
import { seedDatabase } from "../seed/seed";
import { NodeSqliteClient, drizzleNodeSqlite, type SqliteDB } from "./sqlite";

export type DB = SqliteDB<typeof schema>;

// One connection per server process. Kept on globalThis so dev hot reloads reuse it.
const g = globalThis as unknown as { __jmDb?: DB };

function open(): DB {
  const file = path.resolve(config.databaseFile);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const client = new NodeSqliteClient(file);
  client.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON; PRAGMA busy_timeout = 5000;");
  const db = drizzleNodeSqlite(client, schema);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  migrate(db as any, { migrationsFolder: path.resolve("drizzle") });
  const [{ n }] = db.select({ n: count() }).from(schema.categories).all();
  if (n === 0) seedDatabase(db);
  return db;
}

export function getDb(): DB {
  return (g.__jmDb ??= open());
}

export { schema };
