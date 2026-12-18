import { requireAdmin } from "@/server/auth";
import { handle, ok } from "@/server/http";
import { listApplications, listLog, listOrders, listProducts } from "@/server/store";

export const dynamic = "force-dynamic";

// GET /api/admin/overview: everything the admin panel shows. Includes hidden products.
export const GET = handle(async () => {
  await requireAdmin();
  return ok({ products: listProducts({ includeHidden: true }), orders: listOrders(), apps: listApplications(), log: listLog() });
});
