import { eq } from "drizzle-orm";
import { getDb, schema as s } from "@/server/db";
import { body, handle, HttpError, ok } from "@/server/http";
import { startSession } from "@/server/auth";
import { publicUser } from "@/server/store";

// POST /api/auth/otp/verify { phone, code }: check the code, create the account if new, and log in.
export const POST = handle(async (req: Request) => {
  const { phone, code } = await body<{ phone?: string; code?: string }>(req);
  const p = String(phone ?? "").replace(/\D/g, "");
  const db = getDb();
  const otp = db.select().from(s.otpRequests).where(eq(s.otpRequests.phone, p)).get();
  if (!otp || otp.expiresAt < Date.now()) throw new HttpError(400, "That code has expired. Ask for a new one.");
  if (otp.attempts >= 5) throw new HttpError(429, "Too many tries. Ask for a new code.");
  if (String(code ?? "").trim() !== otp.code) {
    db.update(s.otpRequests).set({ attempts: otp.attempts + 1 }).where(eq(s.otpRequests.phone, p)).run();
    throw new HttpError(400, "That code didn't match. Try 123456.");
  }
  db.delete(s.otpRequests).where(eq(s.otpRequests.phone, p)).run();
  let u = db.select().from(s.users).where(eq(s.users.phone, p)).get();
  if (!u) u = db.insert(s.users).values({ phone: p, createdAt: Date.now() }).returning().get();
  await startSession("customer", u.id);
  return ok({ user: publicUser(u) });
});
