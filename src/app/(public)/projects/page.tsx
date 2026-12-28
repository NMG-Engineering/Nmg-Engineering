import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HoverImage } from "@/components/ui/hover-image";
import { SafeImage } from "@/components/ui/safe-image";
import { ProjectCardsSkeleton } from "@/components/ui/section-skeletons";
import { CONFIRMED_PROJECTS } from "@/lib/data/confirmed-projects";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import {
  buildBreadcrumbSchema,
  buildProjectItemListSchema,
} from "@/lib/seo/structured-data";
import { getActiveProjects } from "@/lib/supabase/queries";

export const metadata = buildMetadata({
  title: "Projects",
  description: `Verified solar and electrical engineering project installations by ${SITE_CONFIG.legalName} from ${SITE_CONFIG.location}.`,
  path: "/projects",
});

async function ProjectsGrid() {
  const projects = await getActiveProjects();

  if (projects.length === 0) {
    return (
      <Card className="border-dashed bg-card">
        <CardHeader>
          <CardTitle className="type-h3">No projects published yet</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="type-body text-muted-foreground">
            Verified solar and electrical project installations will appear here once
            published from the admin console.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="outline" size="lg">
              <Link href="/services">Explore Services</Link>
            </Button>
            <Button asChild variant="default" size="lg">
              <Link href="/request-quotation">
                Request a Quotation
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <Card key={project.id} className="flex flex-col justify-between overflow-hidden bg-card shadow-xs">
          <div>
            {project.cover_image_url && (
              <HoverImage className="aspect-[16/10] w-full border-b border-border bg-muted">
                <SafeImage
                  src={project.cover_image_url}
                  alt={
                    project.client_name
                      ? `${project.title} — ${project.client_name}`
                      : `${project.title} — ${SITE_CONFIG.shortName}`
                  }
                  width={900}
                  height={600}
                  loading="lazy"
                  className="size-full object-cover"
                />
              </HoverImage>
            )}
            <CardHeader className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                {project.system_capacity && (
                  <Badge variant="secondary">{project.system_capacity}</Badge>
                )}
                {project.location && (
                  <Badge variant="outline" className="gap-1">
                    <MapPin className="size-3" aria-hidden="true" />
                    <span>{project.location}</span>
                  </Badge>
                )}
              </div>
              <CardTitle className="type-h5 font-bold text-navy">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex min-h-11 items-center hover:text-primary-hover md:min-h-0"
                >
                  {project.title}
                </Link>
              </CardTitle>
              {project.client_name && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-primary-hover">
                  <Building2 className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{project.client_name}</span>
                </p>
              )}
            </CardHeader>
          </div>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>{project.summary || project.location || "Case study details available."}</p>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex min-h-11 items-center gap-1 text-xs font-semibold text-primary-hover hover:underline lg:min-h-0"
            >
              <span>Inspect Technical Scope</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd
        data={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
          buildProjectItemListSchema(CONFIRMED_PROJECTS),
        ]}
      />
      <div className="max-w-3xl space-y-3">
        <Badge variant="secondary">Verified Portfolio — {SITE_CONFIG.legalName}</Badge>
        <h1 className="type-h1 font-bold text-navy">Projects</h1>
        <p className="type-body text-muted-foreground">
          Completed hybrid solar systems, hospital &amp; municipal installations, on-grid
          systems, solar water pumping, and street lighting projects across Nepal.
        </p>
      </div>

      <Suspense fallback={<ProjectCardsSkeleton count={6} />}>
        <ProjectsGrid />
      </Suspense>
    </section>
  );
}
