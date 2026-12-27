import Link from "next/link";
import { ArrowRight, Building2, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HoverImage } from "@/components/ui/hover-image";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SafeImage } from "@/components/ui/safe-image";
import { CONFIRMED_PROJECTS } from "@/lib/data/confirmed-projects";

export interface FeaturedProjectItem {
  id: string;
  slug: string;
  title: string;
  client_name?: string | null;
  location?: string | null;
  system_capacity?: string | null;
  scope?: string | null;
  cover_image_url?: string | null;
  is_verified?: boolean;
}

interface FeaturedProjectsProps {
  projects?: FeaturedProjectItem[];
}

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const effectiveProjects =
    projects && projects.length > 0
      ? projects.slice(0, 6)
      : CONFIRMED_PROJECTS.slice(0, 6);

  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="relative overflow-x-clip bg-dark-navy py-16 text-white sm:py-20 mesh-navy-gold"
    >
      <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <RevealOnScroll className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="type-caption font-mono uppercase tracking-wider text-solar-gold">
              Featured Projects
            </p>
            <h2 id="featured-projects-heading" className="type-h2 font-bold text-white">
              Verified Installations Across Nepal
            </h2>
          </div>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-solar-gold underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0"
          >
            <span>View all 10 verified projects</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {effectiveProjects.map((project) => (
            <Card
              key={project.id}
              className="group overflow-hidden border-white/15 bg-navy/85 text-white shadow-lg transition-all duration-200 hover:-translate-y-1 hover:border-solar-gold/45"
            >
              {project.cover_image_url && (
                <HoverImage className="aspect-[16/10] w-full border-b border-white/10 bg-navy">
                  <SafeImage
                    src={project.cover_image_url}
                    alt={`${project.title}${project.client_name ? ` — ${project.client_name}` : ""}`}
                    width={1344}
                    height={756}
                    loading="lazy"
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className="size-full object-cover"
                  />
                </HoverImage>
              )}
              <CardHeader className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  {project.location && (
                    <Badge className="gap-1 border border-solar-gold/40 bg-solar-gold/15 text-solar-gold">
                      <MapPin className="size-3" aria-hidden="true" />
                      <span>{project.location}</span>
                    </Badge>
                  )}
                  {project.system_capacity && (
                    <Badge variant="outline" className="border-white/25 text-dark-navy-muted">
                      {project.system_capacity}
                    </Badge>
                  )}
                </div>
                <CardTitle className="type-h5 text-white">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex min-h-11 items-center hover:text-solar-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0"
                  >
                    {project.title}
                  </Link>
                </CardTitle>
                {project.client_name && (
                  <p className="flex items-center gap-1.5 text-xs font-medium text-solar-gold">
                    <Building2 className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{project.client_name}</span>
                  </p>
                )}
              </CardHeader>
              <CardContent className="text-sm text-dark-navy-muted">
                {project.scope || "End-to-end solar engineering, commissioning, and ongoing AMC care."}
              </CardContent>
            </Card>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
}
