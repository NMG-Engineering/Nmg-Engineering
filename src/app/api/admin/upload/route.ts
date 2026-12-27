import { NextResponse } from "next/server";
import { verifyAdminAccess } from "@/lib/supabase/admin-queries";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);
const ALLOWED_EXTENSIONS = new Set(["jpg", "jpeg", "png", "webp"]);
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

export async function GET() {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return NextResponse.json({ error: access.error }, { status: 401 });
  }
  return NextResponse.json({ ok: true, bucket: "project-images" });
}

export async function POST(request: Request) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return NextResponse.json({ error: access.error }, { status: 401 });
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No image file provided." }, { status: 400 });
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (!ALLOWED_TYPES.has(file.type) || !ALLOWED_EXTENSIONS.has(ext)) {
    return NextResponse.json(
      { error: "Only JPG, JPEG, PNG, and WEBP images are allowed." },
      { status: 400 },
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: "Image file size must be 5 MB or smaller." },
      { status: 400 },
    );
  }

  const rawStem = file.name.slice(0, file.name.lastIndexOf(".")).toLowerCase();
  const safeStem = rawStem
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "project-image";
  const shortId = crypto.randomUUID().slice(0, 8);
  const safeName = `${safeStem}-${shortId}.${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await access.admin.storage
    .from("project-images")
    .upload(safeName, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const {
    data: { publicUrl },
  } = access.admin.storage.from("project-images").getPublicUrl(safeName);

  return NextResponse.json({ url: publicUrl, path: safeName });
}

export async function DELETE(request: Request) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return NextResponse.json({ error: access.error }, { status: 401 });
  }

  const body = (await request.json().catch(() => null)) as {
    url?: string;
    path?: string;
  } | null;

  let objectPath = body?.path;
  if (!objectPath && body?.url) {
    const marker = "/storage/v1/object/public/project-images/";
    const idx = body.url.indexOf(marker);
    if (idx !== -1) {
      objectPath = body.url.slice(idx + marker.length);
    }
  }

  if (!objectPath) {
    return NextResponse.json({ error: "Missing storage object path." }, { status: 400 });
  }

  const { error } = await access.admin.storage
    .from("project-images")
    .remove([objectPath]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
