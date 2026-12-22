import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "elomran_admin_session";
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

interface AdminSessionPayload {
  email: string;
  exp: number;
}

function getSigningSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.GITHUB_TOKEN ||
    "elomran-local-dev-secret-change-in-vercel"
  );
}

function signToken(payload: AdminSessionPayload): string {
  const data = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSigningSecret())
    .update(data)
    .digest("base64url");
  return `${data}.${sig}`;
}

function verifyToken(token: string): AdminSessionPayload | null {
  try {
    const [data, sig] = token.split(".");
    if (!data || !sig) return null;

    const expected = crypto
      .createHmac("sha256", getSigningSecret())
      .update(data)
      .digest("base64url");

    const sigBuf = Buffer.from(sig);
    const expBuf = Buffer.from(expected);
    if (sigBuf.length !== expBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

    const parsed = JSON.parse(
      Buffer.from(data, "base64url").toString("utf8")
    ) as AdminSessionPayload;
    if (!parsed.exp || parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<{ ok: boolean; email?: string; error?: string }> {
  const cleanEmail = email.trim();
  if (!cleanEmail || !password) {
    return { ok: false, error: "يرجى إدخال البريد الإلكتروني وكلمة المرور." };
  }

  const envEmail = process.env.ADMIN_EMAIL;
  const envPassword = process.env.ADMIN_PASSWORD;

  if (!envEmail || !envPassword) {
    return {
      ok: false,
      error:
        "بيانات الدخول الإدارية (ADMIN_EMAIL و ADMIN_PASSWORD) غير مضافة في Environment Variables بعد.",
    };
  }

  const emailMatch = cleanEmail.toLowerCase() === envEmail.trim().toLowerCase();
  const passBufA = Buffer.from(password, "utf8");
  const passBufB = Buffer.from(envPassword, "utf8");
  const passMatch =
    passBufA.length === passBufB.length &&
    crypto.timingSafeEqual(passBufA, passBufB);

  if (!emailMatch || !passMatch) {
    return { ok: false, error: "بيانات الدخول غير صحيحة." };
  }

  return { ok: true, email: envEmail.trim() };
}

export function createAdminSessionCookie(email: string): {
  name: string;
  value: string;
  options: Record<string, unknown>;
} {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const value = signToken({ email, exp });

  return {
    name: ADMIN_COOKIE_NAME,
    value,
    options: {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: SESSION_TTL_SECONDS,
    },
  };
}

export async function getAdminSession(): Promise<AdminSessionPayload | null> {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
    if (!token) return null;
    return verifyToken(token);
  } catch {
    return null;
  }
}
