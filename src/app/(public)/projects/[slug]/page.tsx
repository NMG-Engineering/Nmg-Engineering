import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HoverImage } from "@/components/ui/hover-image";
import { SafeImage } from "@/components/ui/safe-image";
import { CONFIRMED_SERVICES } from "@/lib/data/confirmed-services";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { getProjectBySlug } from "@/lib/supabase/queries";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  return buildMetadata({
    absoluteTitle: project ? `${project.title} | NMG Projects` : "Projects | NMG Projects",
    description:
      project?.summary ??
      `Project portfolio skeleton for ${SITE_CONFIG.legalName} in ${SITE_CONFIG.location}.`,
    path: `/projects/${slug}`,
    imageUrl: project?.cover_image_url ?? undefined,
  });
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  const matchedService = project?.category
    ? CONFIRMED_SERVICES.find(
        (s) =>
          s.title.toLowerCase() === project.category?.toLowerCase() ||
          s.slug.toLowerCase() === project.category?.toLowerCase(),
      )
    : undefined;

  const serviceHref = matchedService
    ? `/services/${matchedService.slug}`
    : "/services";
  const serviceLabel = matchedService
    ? matchedService.title
    : "Explore Our Services";

  if (!project) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <JsonLd
          data={buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: slug, path: `/projects/${slug}` },
          ])}
        />
        <Card className="border-dashed bg-card">
          <CardHeader>
            <Badge variant="outline" className="w-fit">
              Projects Skeleton
            </Badge>
            <CardTitle className="type-h2 pt-2">No projects published yet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="type-body text-muted-foreground">
              No published project record matched <code className="font-mono">{slug}</code>{" "}
              in Supabase. Approved project case studies will appear here once added in
              the admin console.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link href="/projects">
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back to Projects
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/services">Explore Our Services</Link>
              </Button>
              <Button asChild variant="default">
                <Link href="/request-quotation">
                  Request a Quotation
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-5xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />
      <div className="space-y-3">
        {project.category && <Badge variant="secondary">{project.category}</Badge>}
        <h1 className="type-h1 text-foreground">{project.title}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
          {project.client_name && <span>Client: {project.client_name}</span>}
          {project.location && <span>Location: {project.location}</span>}
          {project.system_capacity && <span>Capacity: {project.system_capacity}</span>}
        </div>
      </div>

      {project.cover_image_url && (
        <HoverImage className="relative aspect-[16/9] rounded-xl border border-border bg-muted">
          <SafeImage
            src={project.cover_image_url}
            alt={
              project.location
                ? `${project.title} in ${project.location} — ${SITE_CONFIG.shortName}`
                : `${project.title} — ${SITE_CONFIG.shortName}`
            }
            width={1280}
            height={720}
            className="size-full object-cover"
          />
        </HoverImage>
      )}

      {project.description && (
        <p className="type-body text-muted-foreground">{project.description}</p>
      )}

      <div className="flex flex-wrap gap-3 border-t border-border pt-6">
        <Button asChild variant="outline">
          <Link href={serviceHref}>
            Related Service: {serviceLabel}
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild variant="default">
          <Link href="/request-quotation">Request a Similar Quotation</Link>
        </Button>
      </div>
    </article>
  );
}
