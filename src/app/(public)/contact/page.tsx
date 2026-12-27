import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Connect with ${SITE_CONFIG.legalName} for solar and electrical engineering quotations.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="mx-auto max-w-6xl space-y-6 px-4 py-16 sm:px-6">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <Badge variant="secondary">{SITE_CONFIG.shortName}</Badge>
      <h1 className="type-h1 text-foreground">Contact &amp; Project Desk</h1>
      <p className="type-body max-w-2xl text-muted-foreground">
        Submit your solar or electrical project requirements online through our structured
        quotation desk. Authoritative office phone, WhatsApp, email, and address details
        are provided in the site footer below.
      </p>
      <Button asChild size="lg">
        <Link href="/request-quotation">
          <span>Request a Quotation</span>
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Button>
    </section>
  );
}
