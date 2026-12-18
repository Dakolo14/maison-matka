// Server-only: a single shared admin password (ADMIN_PASSWORD on Vercel).
// Signing in sets a signed, http-only cookie that lasts 7 days. Changing the
// password on Vercel signs everyone out.
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "mm_admin";
const MAX_AGE = 60 * 60 * 24 * 7;

export const adminConfigured = () => Boolean(process.env.ADMIN_PASSWORD);

const sign = (value) =>
  createHmac("sha256", process.env.ADMIN_PASSWORD).update(`mm-admin:${value}`).digest("hex");
const sha = (value) => createHash("sha256").update(String(value)).digest();

export function passwordMatches(input) {
  if (!adminConfigured()) return false;
  return timingSafeEqual(sha(input), sha(process.env.ADMIN_PASSWORD));
}

export async function startSession() {
  const expires = Date.now() + MAX_AGE * 1000;
  (await cookies()).set(COOKIE, `${expires}.${sign(expires)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const value = (await cookies()).get(COOKIE)?.value ?? "";
  const [expires, signature] = value.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = Buffer.from(sign(expires));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}
