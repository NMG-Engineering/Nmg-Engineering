import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";

function loadEnvLocal() {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!existsSync(envPath)) return;
  const lines = readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIndex = trimmed.indexOf("=");
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const rawVal = trimmed.slice(eqIndex + 1).trim();
    const val = rawVal.replace(/^["']|["']$/g, "");
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

loadEnvLocal();

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY. Set them in .env.local or shell env before running.",
  );
  process.exit(1);
}

const anon = createClient(url, anonKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

async function run() {
  const results = [];

  // 1. anon SELECT enquiries -> must return 0 rows or be blocked
  const { data: enqData, error: enqSelectError } = await anon
    .from("enquiries")
    .select("id")
    .limit(5);
  const enqBlocked =
    Boolean(enqSelectError) || (Array.isArray(enqData) && enqData.length === 0);
  results.push({
    test: "anon SELECT enquiries",
    expected: "0 rows / blocked",
    passed: enqBlocked,
    detail: enqSelectError
      ? `Blocked: ${enqSelectError.message}`
      : `Rows returned: ${enqData?.length ?? 0}`,
  });

  // 2. anon INSERT enquiries (public-safe columns only, no .select()) -> must succeed
  const { error: enqInsertError } = await anon.from("enquiries").insert({
    full_name: "RLS Verification Probe",
    email: "rls-probe@example.com",
    phone: "+9779800000000",
    location: "Lalbandi, Sarlahi, Nepal",
    service_interest: "Solar System Installation",
    message: "Automated RLS verification probe — safe to delete.",
    source_page: "/request-quotation",
  });
  results.push({
    test: "anon INSERT enquiries (public columns)",
    expected: "succeeds",
    passed: !enqInsertError,
    detail: enqInsertError ? `Failed: ${enqInsertError.message}` : "Inserted OK",
  });

  // 3. anon INSERT enquiries with privileged column -> must be blocked
  const { error: privInsertError } = await anon.from("enquiries").insert({
    full_name: "RLS Privilege Probe",
    email: "rls-priv@example.com",
    phone: "+9779800000000",
    message: "Should be blocked due to privileged status field.",
    status: "closed",
  });
  results.push({
    test: "anon INSERT enquiries (privileged status)",
    expected: "blocked",
    passed: Boolean(privInsertError),
    detail: privInsertError
      ? `Blocked: ${privInsertError.message}`
      : "UNEXPECTEDLY SUCCEEDED",
  });

  // 4. anon SELECT services -> must succeed (is_active only)
  const { data: svcData, error: svcError } = await anon
    .from("services")
    .select("id, is_active")
    .limit(10);
  const allActive =
    Array.isArray(svcData) && svcData.every((row) => row.is_active === true);
  results.push({
    test: "anon SELECT services (is_active only)",
    expected: "succeeds, active rows only",
    passed: !svcError && allActive,
    detail: svcError
      ? `Failed: ${svcError.message}`
      : `Rows returned: ${svcData?.length ?? 0}`,
  });

  // 5. anon UPLOAD to project-images bucket -> must be blocked
  const dummyPng = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const { error: storageError } = await anon.storage
    .from("project-images")
    .upload(`rls-probe-${Date.now()}.png`, dummyPng, {
      contentType: "image/png",
      upsert: false,
    });
  results.push({
    test: "anon UPLOAD project-images",
    expected: "blocked",
    passed: Boolean(storageError),
    detail: storageError
      ? `Blocked: ${storageError.message}`
      : "UNEXPECTEDLY SUCCEEDED",
  });

  console.table(results);

  const failed = results.filter((r) => !r.passed);
  if (failed.length > 0) {
    process.exit(1);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
