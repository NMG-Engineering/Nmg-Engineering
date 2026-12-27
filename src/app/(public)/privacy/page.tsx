import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <section className="mx-auto max-w-4xl space-y-4 px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="type-h1 text-foreground">Privacy Policy</h1>
      <p className="type-body text-muted-foreground">
        Legal privacy notice placeholder for {SITE_CONFIG.legalName} ({SITE_CONFIG.location}).
        Formal policy text will be added prior to production launch.
      </p>
    </section>
  );
}
