import { requireAdmin } from "@/server/auth";
import { body, handle, ok } from "@/server/http";
import { setApplicationStatus } from "@/server/store";

// PATCH /api/admin/applications/:id { status: "approved" | "rejected" | "pending" }
export const PATCH = handle(async (req: Request, ctx: { params: Promise<{ id: string }> }) => {
  await requireAdmin();
  const { status } = await body<{ status?: string }>(req);
  return ok({ app: setApplicationStatus((await ctx.params).id, String(status)) });
});
