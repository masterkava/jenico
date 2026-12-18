import { requireUser } from "@/server/auth";
import { body, handle, ok } from "@/server/http";
import { listOrders, placeOrder } from "@/server/store";

export const dynamic = "force-dynamic";

// GET /api/orders: the logged-in shopper's orders.
export const GET = handle(async () => {
  const u = await requireUser();
  return ok({ orders: listOrders({ userId: u.id, phone: u.phone }) });
});

// POST /api/orders { lines, addr, deliv, pay }: place an order. Prices, stock and totals are checked
// on the server, stock is reserved, and the payment is mocked.
export const POST = handle(async (req: Request) => {
  const u = await requireUser();
  const order = placeOrder(u, await body(req));
  return ok({ order }, { status: 201 });
});
