import { CheckCircle2, ShieldCheck } from "lucide-react";
import { QuotationForm } from "@/components/forms/quotation-form";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata({
  title: "Request a Quotation",
  description: `Request a solar or electrical engineering quotation from ${SITE_CONFIG.legalName}.`,
  path: "/request-quotation",
});

interface RequestQuotationPageProps {
  searchParams: Promise<{ service?: string }>;
}

export default async function RequestQuotationPage({
  searchParams,
}: RequestQuotationPageProps) {
  const { service } = await searchParams;

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Request a Quotation", path: "/request-quotation" },
        ])}
      />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-5">
          <Badge variant="secondary">{SITE_CONFIG.shortName}</Badge>
          <h1 className="type-h1 text-foreground">Request a Quotation</h1>
          <p className="type-body text-muted-foreground">
            Share your solar or electrical requirement with{" "}
            {SITE_CONFIG.legalName}. [PLACEHOLDER: add typical response timeframe
            confirmed by office team.]
          </p>

          <Card className="bg-muted">
            <CardHeader>
              <CardTitle className="type-h5 flex items-center gap-2">
                <ShieldCheck className="size-5 text-primary" aria-hidden="true" />
                <span>What Happens Next</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>Engineering load review against your selected service scope.</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>Structured equipment and installation quotation proposal.</span>
              </div>
              <p className="pt-1 text-xs">
                Need direct phone, WhatsApp, or office location? See the footer below.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-7">
          <Card className="bg-card">
            <CardHeader>
              <CardTitle className="type-h3">Project Enquiry Details</CardTitle>
            </CardHeader>
            <CardContent>
              <QuotationForm initialServiceSlug={service} />
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
