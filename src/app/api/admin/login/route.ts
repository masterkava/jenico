import { startSession } from "@/server/auth";
import { config } from "@/server/config";
import { body, handle, HttpError, ok } from "@/server/http";

// POST /api/admin/login { email, password }: staff login (prototype credentials from config).
export const POST = handle(async (req: Request) => {
  const { email, password } = await body<{ email?: string; password?: string }>(req);
  if (String(email ?? "").trim().toLowerCase() !== config.adminEmail || password !== config.adminPassword)
    throw new HttpError(401, "Email or password is wrong. Use the prototype login shown above.");
  await startSession("admin", null);
  return ok({ admin: true });
});
