import { requireAdmin } from "@/server/auth";
import { handle, ok } from "@/server/http";
import { advanceOrder } from "@/server/store";

// POST /api/admin/orders/:id/advance: move an order to the next stage (placed, packed, shipped, delivered).
export const POST = handle(async (_req: Request, ctx: { params: Promise<{ id: string }> }) => {
  await requireAdmin();
  return ok(advanceOrder((await ctx.params).id));
});
