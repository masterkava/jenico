import { requireDemo } from "@/server/auth";
import { getDb } from "@/server/db";
import { handle, ok } from "@/server/http";
import { clearDatabase, seedDatabase } from "@/server/seed/seed";

// POST /api/demo/reset: wipe the database and load the sample data again. Everyone is logged out.
export const POST = handle(async () => {
  requireDemo();
  const db = getDb();
  clearDatabase(db);
  seedDatabase(db);
  return ok({ reset: true });
});
