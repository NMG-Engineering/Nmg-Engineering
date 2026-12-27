import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { sendEnquiryNotification } from "@/lib/email/resend";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { enquirySchema } from "@/lib/validations/enquiry";

const MAX_BODY_BYTES = 32 * 1024; // 32 KB ceiling to prevent oversized JSON DoS

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  const rateLimit = await checkRateLimit(clientIp, 3, 60 * 60 * 1000);

  if (!rateLimit.allowed) {
    const retryAfterSec = Math.max(
      Math.ceil((rateLimit.resetAt - Date.now()) / 1000),
      1,
    );
    return NextResponse.json(
      {
        error:
          "Too many quotation requests from this IP. Please try again later or call +977 9844377399.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(retryAfterSec),
        },
      },
    );
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { error: "Unable to read request body." },
      { status: 400 },
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Request payload exceeds maximum allowed size." },
      { status: 400 },
    );
  }

  let rawBody: unknown;
  try {
    rawBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 },
    );
  }

  // Honeypot check: discard automated spam silently without touching DB or Resend.
  if (
    rawBody &&
    typeof rawBody === "object" &&
    "website" in rawBody &&
    typeof (rawBody as Record<string, unknown>).website === "string" &&
    ((rawBody as Record<string, unknown>).website as string).trim().length > 0
  ) {
    return NextResponse.json({ ok: true });
  }

  const parsed = enquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please check the required form fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const {
    full_name,
    email,
    phone,
    company,
    location,
    service_interest,
    message,
    source_page,
  } = parsed.data;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  const recordPayload = {
    full_name,
    email,
    phone,
    company: company || null,
    location: location || null,
    service_interest: service_interest || null,
    message,
    source_page: source_page || "/request-quotation",
  };

  let dbMode: "service-role" | "anon-rls" | "unconfigured-dry-run" =
    "unconfigured-dry-run";

  if (supabaseUrl && serviceRoleKey) {
    dbMode = "service-role";
    const admin = createSupabaseAdminClient();
    const { error } = await admin.from("enquiries").insert(recordPayload);
    if (error) {
      return NextResponse.json(
        { error: "Unable to record your enquiry at this time. Please call us directly." },
        { status: 500 },
      );
    }
  } else if (supabaseUrl && supabaseAnonKey) {
    dbMode = "anon-rls";
    const anon = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await anon.from("enquiries").insert(recordPayload);
    if (error) {
      return NextResponse.json(
        { error: "Unable to record your enquiry at this time. Please call us directly." },
        { status: 500 },
      );
    }
  }

  const emailResult = await sendEnquiryNotification(parsed.data);

  return NextResponse.json({
    ok: true,
    mode: dbMode,
    emailSent: emailResult.sent,
  });
}
