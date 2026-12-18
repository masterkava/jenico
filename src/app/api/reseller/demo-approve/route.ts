import { eq } from "drizzle-orm";
import { currentUser, requireDemo, requireUser } from "@/server/auth";
import { getDb, schema as s } from "@/server/db";
import { handle, ok } from "@/server/http";
import { publicUser, setApplicationStatus } from "@/server/store";

// POST /api/reseller/demo-approve: the "Prototype: approve now" button on a pending application.
export const POST = handle(async () => {
  requireDemo();
  const u = await requireUser();
  const app = getDb().select().from(s.resellerApplications).where(eq(s.resellerApplications.phone, u.phone)).get();
  if (app) setApplicationStatus(app.id, "approved");
  else getDb().update(s.users).set({ role: "reseller" }).where(eq(s.users.id, u.id)).run();
  return ok({ user: publicUser(await currentUser()) });
});
