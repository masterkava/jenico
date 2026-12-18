// Cookie sessions for shoppers (after phone OTP) and for staff (email and password).
// Both are prototype-grade: the OTP and admin password are fixed in config.
import crypto from "node:crypto";
import { cookies } from "next/headers";
import { and, eq, gt } from "drizzle-orm";
import { getDb, schema as s } from "./db";
import { config } from "./config";
import { HttpError } from "./http";

const COOKIE = { customer: "jm_session", admin: "jm_admin" } as const;
type Kind = keyof typeof COOKIE;

export async function startSession(kind: Kind, userId: number | null) {
  const token = crypto.randomBytes(24).toString("base64url");
  const maxAge = config.sessionDays * 86400;
  getDb().insert(s.sessions).values({ token, kind, userId, expiresAt: Date.now() + maxAge * 1000 }).run();
  (await cookies()).set(COOKIE[kind], token, { httpOnly: true, sameSite: "lax", path: "/", maxAge, secure: process.env.NODE_ENV === "production" });
}

export async function endSession(kind: Kind) {
  const jar = await cookies();
  const token = jar.get(COOKIE[kind])?.value;
  if (token) getDb().delete(s.sessions).where(eq(s.sessions.token, token)).run();
  jar.delete(COOKIE[kind]);
}

async function session(kind: Kind) {
  const token = (await cookies()).get(COOKIE[kind])?.value;
  if (!token) return null;
  return getDb().select().from(s.sessions)
    .where(and(eq(s.sessions.token, token), eq(s.sessions.kind, kind), gt(s.sessions.expiresAt, Date.now()))).get() ?? null;
}

export async function currentUser() {
  const sess = await session("customer");
  if (!sess?.userId) return null;
  return getDb().select().from(s.users).where(eq(s.users.id, sess.userId)).get() ?? null;
}

export async function requireUser() {
  const u = await currentUser();
  if (!u) throw new HttpError(401, "Log in first.");
  return u;
}

export async function isAdmin() {
  return !!(await session("admin"));
}

export async function requireAdmin() {
  if (!(await isAdmin())) throw new HttpError(401, "Staff login needed.");
}

export function requireDemo() {
  if (!config.demoMode) throw new HttpError(403, "Demo shortcuts are turned off on this server.");
}
