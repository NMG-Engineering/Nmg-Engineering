import Link from "next/link";
import { FileDown, FileText } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { getActiveResources } from "@/lib/supabase/queries";

export const metadata = buildMetadata({
  title: "Resources & Downloads",
  description: `Download official PDF brochures, company profile documents, AMC plans, and technical guides from ${SITE_CONFIG.legalName}.`,
  path: "/resources",
});

export default async function ResourcesPage() {
  const resources = await getActiveResources();

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Resources & Downloads", path: "/resources" },
        ])}
      />
      <div className="max-w-3xl space-y-3">
        <Badge variant="secondary">Corporate Documents</Badge>
        <h1 className="type-h1 font-bold text-navy">Resources &amp; Downloads</h1>
        <p className="type-body text-muted-foreground">
          Official PDF documentation from {SITE_CONFIG.legalName} — including Company
          Profile, Annual Maintenance Contract (AMC) brochures, and safety documentation.
        </p>
      </div>

      {resources.length === 0 ? (
        <Card className="border-dashed bg-muted/40">
          <CardHeader>
            <CardTitle className="type-h4 text-navy">
              Document Library Ready
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-muted-foreground">
            <p>
              Official PDF brochures, Company Profile documents, and safety certificates
              published via the Admin Resources console will appear here for instant
              download.
            </p>
            <Button asChild size="lg">
              <Link href="/request-quotation">Request Specifications via Quotation</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((doc) => (
            <Card key={doc.id} className="flex flex-col justify-between bg-card">
              <CardHeader className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <FileText className="size-5" aria-hidden="true" />
                  </span>
                  <Badge variant="outline">{doc.file_type}</Badge>
                </div>
                <CardTitle className="type-h5 font-bold text-navy">
                  {doc.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {doc.description && (
                  <p className="text-sm text-muted-foreground">{doc.description}</p>
                )}
                <Button asChild className="w-full min-h-11">
                  <a
                    href={doc.file_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                  >
                    <FileDown className="size-4" aria-hidden="true" />
                    <span>Download {doc.file_type}</span>
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
