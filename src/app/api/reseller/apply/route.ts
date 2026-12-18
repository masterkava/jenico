import { currentUser, requireUser } from "@/server/auth";
import { body, handle, ok } from "@/server/http";
import { applyReseller, publicUser } from "@/server/store";

// POST /api/reseller/apply { owner, name, type, city, pin, gst, vol }: send a reseller application.
export const POST = handle(async (req: Request) => {
  applyReseller(await requireUser(), await body(req));
  return ok({ user: publicUser(await currentUser()) }, { status: 201 });
});
