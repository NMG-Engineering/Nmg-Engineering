import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata({
  title: "Insights",
  description: `Technical guides and solar/electrical updates from ${SITE_CONFIG.legalName}.`,
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/insights" },
        ])}
      />
      <h1 className="type-h1 text-foreground">Insights</h1>
      <p className="type-body mt-3 text-muted-foreground">
        Insights route skeleton. Published articles from{" "}
        <code className="font-mono">blog_posts</code> will appear here.
      </p>
    </section>
  );
}
