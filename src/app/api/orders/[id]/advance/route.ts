import { requireDemo, requireUser } from "@/server/auth";
import { handle, ok } from "@/server/http";
import { advanceOrder } from "@/server/store";

// POST /api/orders/:id/advance: prototype shortcut on the account page to move your own order along.
export const POST = handle(async (_req: Request, ctx: { params: Promise<{ id: string }> }) => {
  requireDemo();
  const u = await requireUser();
  return ok(advanceOrder((await ctx.params).id, u.id));
});
