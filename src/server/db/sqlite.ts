// Drizzle on top of Node's built-in SQLite (node:sqlite), so `npm install` never has to
// download or compile a native database driver on any OS.
//
// Drizzle 0.45 has no node:sqlite driver yet, so this reuses its synchronous better-sqlite3
// session (which only needs prepare/run/all/get/raw/transaction) with a small adapter.
// When Drizzle ships `drizzle-orm/node-sqlite`, this file can be replaced by that import.
import { DatabaseSync, type StatementSync } from "node:sqlite";
import { BetterSQLiteSession } from "drizzle-orm/better-sqlite3/session";
import { BaseSQLiteDatabase } from "drizzle-orm/sqlite-core/db";
import { SQLiteSyncDialect } from "drizzle-orm/sqlite-core/dialect";
import { createTableRelationsHelpers, extractTablesRelationalConfig } from "drizzle-orm/relations";

type Params = (null | number | bigint | string | Uint8Array)[];
export type RunResult = { changes: number | bigint; lastInsertRowid: number | bigint };

// The subset of the better-sqlite3 Statement API that Drizzle calls.
class Statement {
  private arrays?: StatementSync;
  constructor(private db: DatabaseSync, private sql: string, private stmt: StatementSync) {}
  run(...p: Params): RunResult { return this.stmt.run(...p); }
  all(...p: Params) { return this.stmt.all(...p); }
  get(...p: Params) { return this.stmt.get(...p); }
  // Rows as arrays, so joined tables with the same column names (e.g. two "id"s) don't collide.
  raw() {
    if (!this.arrays) { this.arrays = this.db.prepare(this.sql); this.arrays.setReturnArrays(true); }
    const s = this.arrays;
    return { all: (...p: Params) => s.all(...p) as unknown[], get: (...p: Params) => s.get(...p) as unknown };
  }
}

// The subset of the better-sqlite3 Database API that Drizzle calls.
export class NodeSqliteClient {
  readonly db: DatabaseSync;
  constructor(file: string) { this.db = new DatabaseSync(file); }
  exec(sql: string) { this.db.exec(sql); }
  prepare(sql: string) { return new Statement(this.db, sql, this.db.prepare(sql)); }
  transaction<T>(fn: (...a: unknown[]) => T) {
    const wrap = (mode: string) => (...a: unknown[]): T => {
      this.db.exec(`BEGIN ${mode}`);
      try { const r = fn(...a); this.db.exec("COMMIT"); return r; }
      catch (e) { if (this.db.isTransaction) this.db.exec("ROLLBACK"); throw e; }
    };
    return Object.assign(wrap("DEFERRED"), { deferred: wrap("DEFERRED"), immediate: wrap("IMMEDIATE"), exclusive: wrap("EXCLUSIVE") });
  }
}

export type SqliteDB<S extends Record<string, unknown>> = BaseSQLiteDatabase<"sync", RunResult, S> & { $client: NodeSqliteClient };

export function drizzleNodeSqlite<S extends Record<string, unknown>>(client: NodeSqliteClient, fullSchema: S): SqliteDB<S> {
  const dialect = new SQLiteSyncDialect();
  const cfg = extractTablesRelationalConfig(fullSchema, createTableRelationsHelpers);
  const schema = { fullSchema, schema: cfg.tables, tableNamesMap: cfg.tableNamesMap };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const session = new BetterSQLiteSession(client as any, dialect, schema, {});
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const db = new BaseSQLiteDatabase("sync", dialect, session as any, schema as any) as SqliteDB<S>;
  db.$client = client;
  return db;
}
