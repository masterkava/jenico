import { eq } from "drizzle-orm";
import { requireUser } from "@/server/auth";
import { getDb, schema as s } from "@/server/db";
import { body, handle, ok } from "@/server/http";

// PUT /api/me/cart { cart: [{ id, q }] }: save the cart so it follows the shopper across devices.
export const PUT = handle(async (req: Request) => {
  const u = await requireUser();
  const { cart } = await body<{ cart?: unknown }>(req);
  const clean = (Array.isArray(cart) ? cart : [])
    .filter((l): l is { id: string; q: number } => !!l && typeof l.id === "string" && Number(l.q) > 0)
    .slice(0, 100).map((l) => ({ id: l.id.slice(0, 20), q: Math.min(9999, Math.floor(Number(l.q))) }));
  getDb().update(s.users).set({ cart: clean }).where(eq(s.users.id, u.id)).run();
  return ok({ cart: clean });
});
