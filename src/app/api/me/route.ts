import { eq } from "drizzle-orm";
import { currentUser, isAdmin, requireUser } from "@/server/auth";
import { getDb, schema as s } from "@/server/db";
import { body, handle, ok, str } from "@/server/http";
import { listOrders, publicUser } from "@/server/store";
import { config } from "@/server/config";

export const dynamic = "force-dynamic";

// GET /api/me: the logged-in shopper (or null), their saved cart and their orders.
export const GET = handle(async () => {
  const u = await currentUser();
  return ok({ user: publicUser(u), orders: u ? listOrders({ userId: u.id, phone: u.phone }) : [], admin: await isAdmin(), demoMode: config.demoMode });
});

// PATCH /api/me { name }: set the shopper's name after first login.
export const PATCH = handle(async (req: Request) => {
  const u = await requireUser();
  const { name } = await body<{ name?: string }>(req);
  const n = str(name, 80) || "Customer";
  getDb().update(s.users).set({ name: n }).where(eq(s.users.id, u.id)).run();
  return ok({ user: publicUser({ ...u, name: n }) });
});
