import { getDb, schema as s } from "@/server/db";
import { body, handle, HttpError, ok } from "@/server/http";
import { config } from "@/server/config";

// POST /api/auth/otp/request { phone }: "send" a one-time code.
// Mock: no SMS goes out, and the code is always MOCK_OTP_CODE (123456 by default).
export const POST = handle(async (req: Request) => {
  const { phone } = await body<{ phone?: string }>(req);
  const p = String(phone ?? "").replace(/\D/g, "");
  if (!/^[6-9]\d{9}$/.test(p)) throw new HttpError(400, "Enter a 10-digit Indian mobile number.");
  const row = { phone: p, code: config.mockOtpCode, expiresAt: Date.now() + 10 * 60e3, attempts: 0 };
  getDb().insert(s.otpRequests).values(row).onConflictDoUpdate({ target: s.otpRequests.phone, set: row }).run();
  return ok({ sent: true, phone: p, mock: true });
});
