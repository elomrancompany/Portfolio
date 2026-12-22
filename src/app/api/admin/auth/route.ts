import { NextRequest, NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createAdminSessionCookie,
  getAdminSession,
  verifyAdminCredentials,
} from "@/lib/auth";
import { getGitHubConfig } from "@/lib/github-store";

export async function GET() {
  const session = await getAdminSession();
  const gh = getGitHubConfig();
  return NextResponse.json({
    authenticated: Boolean(session),
    email: session?.email || null,
    githubConfigured: gh.configured,
    githubRepo: gh.repo,
    githubBranch: gh.branch,
    envAuthConfigured: Boolean(
      process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD
    ),
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const email = String(body.email || "");
    const password = String(body.password || "");

    const result = await verifyAdminCredentials(email, password);
    if (!result.ok || !result.email) {
      return NextResponse.json(
        { error: result.error || "Unauthorized" },
        { status: 401 }
      );
    }

    const cookie = createAdminSessionCookie(result.email);
    const res = NextResponse.json({ ok: true, email: result.email });
    res.cookies.set(cookie.name, cookie.value, cookie.options);
    return res;
  } catch {
    return NextResponse.json(
      { error: "Invalid login request." },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE_NAME, "", {
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });
  return res;
}
