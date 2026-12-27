import Link from "next/link";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-container";
import { CONFIRMED_SERVICES } from "@/lib/data/confirmed-services";
import type { ServiceSummary } from "@/lib/supabase/queries";
import { ServiceCard } from "./service-card";

interface CoreServicesProps {
  services: ServiceSummary[];
}

export function CoreServices({ services }: CoreServicesProps) {
  const effectiveServices: ServiceSummary[] =
    services.length > 0
      ? services
      : CONFIRMED_SERVICES.map((s) => ({
          id: s.id,
          slug: s.slug,
          title: s.title,
          short_description: s.short_description,
          icon: s.icon_name,
          display_order: s.display_order,
        }));

  return (
    <section
      aria-labelledby="core-services-heading"
      className="overflow-x-clip border-b border-border bg-muted py-16 sm:py-20 bg-dot-pattern"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="type-caption font-mono uppercase tracking-wider text-primary-hover">
              Core Services
            </p>
            <h2 id="core-services-heading" className="type-h2 font-bold text-navy">
              Solar &amp; Electrical Capabilities
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center text-sm font-medium text-primary-hover underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0"
          >
            View all services
          </Link>
        </div>

        <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {effectiveServices.map((service) => (
            <StaggerItem key={service.id}>
              <ServiceCard
                slug={service.slug}
                title={service.title}
                description={
                  service.short_description ||
                  "End-to-end engineering execution backed by certified technicians and Tier-1 hardware."
                }
                iconName={service.icon}
              />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </RevealOnScroll>
    </section>
  );
}
