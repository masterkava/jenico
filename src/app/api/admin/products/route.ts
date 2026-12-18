import { requireAdmin } from "@/server/auth";
import { body, handle, ok } from "@/server/http";
import { createProduct, listProducts } from "@/server/store";

export const dynamic = "force-dynamic";

export const GET = handle(async () => { await requireAdmin(); return ok({ products: listProducts({ includeHidden: true }) }); });

// POST /api/admin/products { id?, name, cat, ... }: add a product.
export const POST = handle(async (req: Request) => {
  await requireAdmin();
  return ok({ product: createProduct(await body(req)) }, { status: 201 });
});
