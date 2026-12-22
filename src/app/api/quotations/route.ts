import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getQuotations, saveQuotations } from "@/lib/cms";
import { getGitHubConfig } from "@/lib/github-store";
import type { QuotationRequest, QuotationStatus } from "@/lib/types";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const full_name = String(body.full_name || "").trim();
    const company_name = String(body.company_name || "").trim();
    const phone = String(body.phone || "").trim();
    const email = String(body.email || "").trim();
    const project_location = String(body.project_location || "").trim();
    const project_type = String(body.project_type || "").trim();
    const required_services = Array.isArray(body.required_services)
      ? body.required_services.map((s: unknown) => String(s))
      : [];
    const project_details = String(body.project_details || "").trim();
    const locale = body.locale === "en" ? "en" : "ar";

    if (
      !full_name ||
      !phone ||
      !email ||
      !project_location ||
      !project_type ||
      required_services.length === 0 ||
      project_details.length < 10
    ) {
      return NextResponse.json(
        { error: "Please fill in all required quotation fields." },
        { status: 400 }
      );
    }

    const gh = getGitHubConfig();
    if (!gh.configured && process.env.VERCEL) {
      return NextResponse.json({
        ok: true,
        persisted: false,
        message: "Quotation validated (GITHUB_TOKEN not configured yet).",
      });
    }

    const existing = await getQuotations();
    const record: QuotationRequest = {
      id: `qt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      full_name,
      company_name,
      phone,
      email,
      project_location,
      project_type,
      required_services,
      project_details,
      locale,
      status: "new",
      admin_notes: "",
      created_at: new Date().toISOString(),
    };

    const nextList = [record, ...existing];
    await saveQuotations(
      nextList,
      `feat(quote): save quotation request from ${full_name}`
    );

    return NextResponse.json({ ok: true, persisted: true });
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Invalid request payload.",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const items = await getQuotations();
  return NextResponse.json({ items, configured: getGitHubConfig().configured });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const id = String(body.id || "");
  if (!id) {
    return NextResponse.json(
      { error: "Quotation ID required" },
      { status: 400 }
    );
  }

  const items = await getQuotations();
  const idx = items.findIndex((q) => q.id === id);
  if (idx < 0) {
    return NextResponse.json({ error: "Quotation not found" }, { status: 404 });
  }

  if (body.status) {
    items[idx].status = String(body.status) as QuotationStatus;
  }
  if (typeof body.admin_notes === "string") {
    items[idx].admin_notes = body.admin_notes;
  }

  await saveQuotations(items, `chore(quote): update status for ${id}`);
  return NextResponse.json({ ok: true });
}
