import { JsonLd } from "@/components/seo/json-ld";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata({
  title: "Blog",
  description: `Articles and field updates from ${SITE_CONFIG.legalName} in ${SITE_CONFIG.location}.`,
  path: "/blog",
});

export default function BlogPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ])}
      />
      <h1 className="type-h1 text-foreground">Blog</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Blog route skeleton. Published articles will load from Supabase.
      </p>
    </section>
  );
}
