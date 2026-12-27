import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, ChevronRight } from "lucide-react";
import { ServiceIcon } from "@/components/layout/service-icon";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SafeImage } from "@/components/ui/safe-image";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import {
  buildBreadcrumbSchema,
  buildServiceSchema,
} from "@/lib/seo/structured-data";
import { getActiveServices, getServiceBySlug } from "@/lib/supabase/queries";

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    return buildMetadata({
      title: "Service Not Found",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: service.title,
    description: service.short_description || service.description,
    path: `/services/${service.slug}`,
    imageUrl: service.image_url,
  });
}

export default async function ServiceDetailPage({ params }: ServiceDetailPageProps) {
  const { slug } = await params;
  const [service, allServices] = await Promise.all([
    getServiceBySlug(slug),
    getActiveServices(),
  ]);

  if (!service) {
    notFound();
  }

  const relatedServices = allServices
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3);

  return (
    <article className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <JsonLd
        data={[
          buildServiceSchema({
            title: service.title,
            description: service.short_description || service.description,
            slug: service.slug,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: service.title, path: `/services/${service.slug}` },
          ]),
        ]}
      />
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-muted-foreground">
        <Link href="/" className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Home
        </Link>
        <ChevronRight className="size-4" aria-hidden="true" />
        <Link href="/services" className="hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          Services
        </Link>
        <ChevronRight className="size-4" aria-hidden="true" />
        <span aria-current="page" className="font-medium text-foreground">
          {service.title}
        </span>
      </nav>

      <header className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="gap-1.5 bg-secondary text-secondary-foreground">
              <ServiceIcon name={service.icon_name} className="size-3.5" aria-hidden="true" />
              <span>Service Specification</span>
            </Badge>
            <Badge variant="outline" className="border-accent/40 text-accent">
              {SITE_CONFIG.location}
            </Badge>
          </div>

          <h1 className="type-h1 text-foreground">{service.title}</h1>

          <p className="type-body text-muted-foreground">{service.short_description}</p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button asChild size="lg" variant="default">
              <Link href={`/request-quotation?service=${encodeURIComponent(service.slug)}`}>
                Request a Quotation
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/services">All Services</Link>
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl border border-border bg-muted">
            <SafeImage
              src={service.image_url || "/images/hero-placeholder.png"}
              alt={`${service.title} visual slot placeholder — ${SITE_CONFIG.shortName}`}
              width={1200}
              height={800}
              priority
              className="size-full object-cover"
            />
          </div>
        </div>
      </header>

      <section aria-labelledby="overview-heading" className="rounded-xl border border-border bg-muted p-6 sm:p-8">
        <h2 id="overview-heading" className="type-h3 text-foreground">
          Overview
        </h2>
        <p className="type-body mt-3 max-w-4xl text-muted-foreground">
          {service.description}
        </p>
      </section>

      <section aria-labelledby="scope-heading" className="space-y-4">
        <h2 id="scope-heading" className="type-h2 text-foreground">
          Scope of Work
        </h2>
        {service.scope_of_work.length === 0 ? (
          <p className="type-body text-muted-foreground">
            [PLACEHOLDER: Scope of work items will be added from Supabase.]
          </p>
        ) : (
          <ul className="grid gap-3 sm:grid-cols-2">
            {service.scope_of_work.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
              >
                <CheckCircle2
                  className="mt-0.5 size-5 shrink-0 text-primary"
                  aria-hidden="true"
                />
                <span className="type-body text-card-foreground">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="specs-heading" className="space-y-4">
        <h2 id="specs-heading" className="type-h2 text-foreground">
          Technical Specifications
        </h2>
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <Table>
            <TableHeader className="bg-muted">
              <TableRow>
                <TableHead className="w-1/3 font-semibold text-foreground">
                  Parameter
                </TableHead>
                <TableHead className="font-semibold text-foreground">
                  Specification
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {service.technical_specifications.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={2} className="text-muted-foreground">
                    [PLACEHOLDER: Technical specification rows pending confirmation.]
                  </TableCell>
                </TableRow>
              ) : (
                service.technical_specifications.map((row) => (
                  <TableRow key={row.parameter}>
                    <TableCell className="font-medium whitespace-normal text-foreground">
                      {row.parameter}
                    </TableCell>
                    <TableCell className="whitespace-normal text-muted-foreground">
                      {row.specification}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </section>

      {relatedServices.length > 0 && (
        <section aria-labelledby="related-heading" className="space-y-4 border-t border-border pt-10">
          <h2 id="related-heading" className="type-h2 text-foreground">
            Related Services
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {relatedServices.map((rel) => (
              <Card key={rel.slug} className="bg-card">
                <CardHeader>
                  <CardTitle className="type-h5">
                    <Link
                      href={`/services/${rel.slug}`}
                      className="hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {rel.title}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="type-caption text-muted-foreground">
                    {rel.short_description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      <section
        aria-labelledby="service-cta-heading"
        className="rounded-2xl bg-secondary p-8 text-secondary-foreground sm:p-10"
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-2">
            <h2 id="service-cta-heading" className="type-h2 text-white">
              Need {service.title}?
            </h2>
            <p className="type-body text-dark-navy-muted">
              Request a site assessment or quotation from {SITE_CONFIG.legalName}.
            </p>
          </div>
          <Button asChild size="lg" variant="default">
            <Link href={`/request-quotation?service=${encodeURIComponent(service.slug)}`}>
              Request a Quotation
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </article>
  );
}
