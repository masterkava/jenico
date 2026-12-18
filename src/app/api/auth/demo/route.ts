import { eq } from "drizzle-orm";
import { endSession, requireDemo, startSession } from "@/server/auth";
import { getDb, schema as s } from "@/server/db";
import { body, handle, HttpError, ok } from "@/server/http";
import { DEMO_USERS } from "@/server/seed/seed";
import { publicUser } from "@/server/store";

// POST /api/auth/demo { as: "guest" | "customer" | "reseller" }: the Prototype bar's "View as" shortcut.
export const POST = handle(async (req: Request) => {
  requireDemo();
  const { as } = await body<{ as?: string }>(req);
  await endSession("customer");
  if (as === "guest") return ok({ user: null });
  const demo = DEMO_USERS[as as keyof typeof DEMO_USERS];
  if (!demo) throw new HttpError(400, "Unknown demo role.");
  const db = getDb();
  let u = db.select().from(s.users).where(eq(s.users.phone, demo.phone)).get();
  if (!u) u = db.insert(s.users).values({ ...demo, createdAt: Date.now() }).returning().get();
  else u = db.update(s.users).set({ role: demo.role, biz: demo.biz ?? u.biz, name: u.name || demo.name }).where(eq(s.users.id, u.id)).returning().get();
  await startSession("customer", u.id);
  return ok({ user: publicUser(u) });
});
