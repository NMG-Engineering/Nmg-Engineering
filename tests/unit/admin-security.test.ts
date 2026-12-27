import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

function walkFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      out.push(...walkFiles(full));
    } else if (full.endsWith(".ts") || full.endsWith(".tsx")) {
      out.push(full);
    }
  }
  return out;
}

describe("Phase 06 Security Isolation", () => {
  it("never imports lib/supabase/admin or references SUPABASE_SERVICE_ROLE_KEY in client components", () => {
    const srcFiles = walkFiles(path.resolve(process.cwd(), "src"));
    const clientFiles = srcFiles.filter((file) => {
      const content = readFileSync(file, "utf8").trimStart();
      return content.startsWith('"use client"') || content.startsWith("'use client'");
    });

    expect(clientFiles.length).toBeGreaterThan(0);

    for (const file of clientFiles) {
      const content = readFileSync(file, "utf8");
      expect(content).not.toContain("SUPABASE_SERVICE_ROLE_KEY");
      expect(content).not.toMatch(/["']@\/lib\/supabase\/admin["']/);
    }
  });
});
