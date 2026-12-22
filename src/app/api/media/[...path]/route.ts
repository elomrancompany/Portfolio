import { NextRequest, NextResponse } from "next/server";
import { readMediaFromStore } from "@/lib/github-store";

const MIME_MAP: Record<string, string> = {
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
  svg: "image/svg+xml",
  mp4: "video/mp4",
  webm: "video/webm",
  mov: "video/quicktime",
};

export async function GET(
  _req: NextRequest,
  { params }: { params: { path: string[] } }
) {
  const rel = (params.path || []).join("/");
  if (!rel) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const buffer = await readMediaFromStore(rel);
  if (!buffer) {
    return NextResponse.json({ error: "Media not found" }, { status: 404 });
  }

  const ext = rel.split(".").pop()?.toLowerCase() || "";
  const contentType = MIME_MAP[ext] || "application/octet-stream";

  return new NextResponse(new Uint8Array(buffer), {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
