import { requireAdmin } from "@/server/auth";
import { body, handle, ok } from "@/server/http";
import { updateProduct } from "@/server/store";

// PATCH /api/admin/products/:id { any product fields }: edit a product. Live on the store at once.
export const PATCH = handle(async (req: Request, ctx: { params: Promise<{ id: string }> }) => {
  await requireAdmin();
  return ok({ product: updateProduct((await ctx.params).id, await body(req)) });
});
