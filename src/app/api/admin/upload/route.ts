import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { uploadMediaFile } from "@/lib/github-store";

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const folder = String(formData.get("folder") || "zomra-east").replace(
      /[^a-zA-Z0-9_-]/g,
      ""
    );

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Guard Vercel serverless body limit (~4.5MB)
    if (file.size > 4.2 * 1024 * 1024) {
      return NextResponse.json(
        {
          error:
            "حجم الملف يتجاوز 4MB (حد رفع Vercel المباشر). للفيديوهات الكبيرة يمكنك رفعها على YouTube/Drive/GitHub وإدخال الرابط مباشرة.",
        },
        { status: 413 }
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
    const filename = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2, 8)}.${ext}`;
    const relativePath = `public/uploads/${folder}/${filename}`;

    const uploaded = await uploadMediaFile(
      relativePath,
      buffer,
      `feat(media): upload ${filename} for ${folder}`
    );

    return NextResponse.json({
      ok: true,
      url: uploaded.publicUrl,
      persistedTo: uploaded.persistedTo,
      media_type: file.type.startsWith("video/") ? "video" : "image",
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    );
  }
}
