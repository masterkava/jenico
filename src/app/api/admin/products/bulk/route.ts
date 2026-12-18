import { requireAdmin } from "@/server/auth";
import { body, handle, ok } from "@/server/http";
import { bulkUpdate, listProducts } from "@/server/store";

// POST /api/admin/products/bulk { changes: { [id]: fields }, adds: [product] }: apply a reviewed
// spreadsheet import in one transaction.
export const POST = handle(async (req: Request) => {
  await requireAdmin();
  const { changes, adds } = await body<{ changes?: Record<string, Record<string, unknown>>; adds?: Record<string, unknown>[] }>(req);
  const applied = bulkUpdate(changes ?? {}, adds ?? []);
  return ok({ applied, products: listProducts({ includeHidden: true }) });
});
