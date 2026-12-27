import { NextResponse } from "next/server";
import { verifyAdminAccess } from "@/lib/supabase/admin-queries";

const MAX_PDF_SIZE = 10 * 1024 * 1024; // 10 MB

export async function GET() {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return NextResponse.json({ error: access.error }, { status: 401 });
  }
  return NextResponse.json({ ok: true, bucket: "company-resources" });
}

export async function POST(request: Request) {
  const access = await verifyAdminAccess();
  if (!access.authorized) {
    return NextResponse.json({ error: access.error }, { status: 401 });
  }

  const formData = await request.formData().catch(() => null);
  const file = formData?.get("file");

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No PDF file provided." }, { status: 400 });
  }

  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  if (file.type !== "application/pdf" || ext !== "pdf") {
    return NextResponse.json(
      { error: "Only PDF documents (.pdf) are allowed." },
      { status: 400 },
    );
  }

  if (file.size > MAX_PDF_SIZE) {
    return NextResponse.json(
      { error: "PDF file size must be 10 MB or smaller." },
      { status: 400 },
    );
  }

  const rawStem = file.name.slice(0, file.name.lastIndexOf(".")).toLowerCase();
  const safeStem =
    rawStem
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "nmg-resource";
  const shortId = crypto.randomUUID().slice(0, 8);
  const safeName = `${safeStem}-${shortId}.pdf`;
  const buffer = Buffer.from(await file.arrayBuffer());

  const { error: uploadError } = await access.admin.storage
    .from("company-resources")
    .upload(safeName, buffer, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (uploadError) {
    return NextResponse.json({ error: uploadError.message }, { status: 500 });
  }

  const {
    data: { publicUrl },
  } = access.admin.storage.from("company-resources").getPublicUrl(safeName);

  return NextResponse.json({
    url: publicUrl,
    path: safeName,
    size: file.size,
  });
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
    const marker = "/storage/v1/object/public/company-resources/";
    const idx = body.url.indexOf(marker);
    if (idx !== -1) {
      objectPath = body.url.slice(idx + marker.length);
    }
  }

  if (!objectPath) {
    return NextResponse.json({ error: "Missing storage object path." }, { status: 400 });
  }

  const { error } = await access.admin.storage
    .from("company-resources")
    .remove([objectPath]);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
