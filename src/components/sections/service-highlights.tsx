import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { HoverImage } from "@/components/ui/hover-image";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SafeImage } from "@/components/ui/safe-image";
import { CONFIRMED_SERVICES } from "@/lib/data/confirmed-services";
import type { ServiceSummary } from "@/lib/supabase/queries";

interface ServiceHighlightsProps {
  services: ServiceSummary[];
}

const BENTO_TILES = [
  {
    slug: "solar-system-maintenance",
    image: "/images/marketing/technician-amc.webp",
    alt: "Conceptual Nepali solar engineer performing rooftop array maintenance — NMG Engineering marketing visual",
    chip: "Scheduled AMC",
    metric: "Preventive Care",
    title: "Solar Installation & Maintenance",
    summary:
      "Preventive rooftop and ground-mount diagnostics, thermal audits, and system optimization across residential and commercial facilities.",
    span: "lg:col-span-6 lg:row-span-2",
    aspect: "aspect-[16/10] lg:aspect-auto lg:min-h-[420px]",
  },
  {
    slug: "solar-water-pumping",
    image: "/images/marketing/water-pumping.webp",
    alt: "Conceptual solar-powered agricultural water pumping installation — NMG Engineering marketing visual",
    chip: "DC / AC MPPT",
    metric: "Agro-Irrigation",
    title: "Solar Water Pumping",
    summary:
      "Submersible and surface irrigation packages engineered for rural farms and community water supply across Nepal.",
    span: "lg:col-span-6",
    aspect: "aspect-[16/9] lg:min-h-[200px]",
  },
  {
    slug: "electrical-installation",
    image: "/images/marketing/electrical-works.webp",
    alt: "Conceptual electrical engineer wiring solar inverter and distribution panel — NMG Engineering marketing visual",
    chip: "IEC / NEC Safety",
    metric: "LV Switchgear",
    title: "Electrical & Inverter Works",
    summary:
      "Three-phase distribution boards, surge protection, changeover switching, and dedicated copper earthing.",
    span: "lg:col-span-6",
    aspect: "aspect-[16/9] lg:min-h-[200px]",
  },
] as const;

export function ServiceHighlights({ services }: ServiceHighlightsProps) {
  const effectiveServices =
    services.length > 0
      ? services
      : CONFIRMED_SERVICES.map((s) => ({ id: s.id, title: s.title, slug: s.slug }));

  return (
    <section
      aria-labelledby="service-highlights-heading"
      className="relative overflow-x-clip border-b border-border bg-muted py-16 sm:py-20 bg-dot-pattern"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="type-caption font-mono uppercase tracking-wider text-primary-hover">
              Service Highlights
            </p>
            <h2 id="service-highlights-heading" className="type-h2 font-bold text-navy">
              Clean Energy &amp; Electrical Disciplines
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary-hover underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0"
          >
            <span>Explore all {effectiveServices.length} services</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-12">
          {BENTO_TILES.map((tile) => (
            <Link
              key={tile.slug}
              href={`/services/${tile.slug}`}
              className={`group relative flex overflow-hidden rounded-2xl border border-border bg-navy text-white shadow-sm transition-shadow hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${tile.span} ${tile.aspect}`}
            >
              <HoverImage className="absolute inset-0 size-full">
                <SafeImage
                  src={tile.image}
                  alt={tile.alt}
                  width={1344}
                  height={756}
                  loading="lazy"
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="size-full object-cover"
                />
              </HoverImage>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/65 to-navy/25 transition-opacity group-hover:opacity-95"
              />
              <div className="relative z-10 mt-auto flex w-full flex-col justify-end gap-2.5 p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="border border-solar-gold/40 bg-navy/90 text-solar-gold">
                    {tile.chip}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="border-white/25 bg-navy/85 text-white"
                  >
                    {tile.metric}
                  </Badge>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h3 className="type-h4 text-white">{tile.title}</h3>
                    <p className="mt-1 max-w-[60ch] text-sm text-dark-navy-muted">
                      {tile.summary}
                    </p>
                  </div>
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors group-hover:border-primary group-hover:bg-primary">
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-4 grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-xs sm:p-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <HoverImage className="aspect-[16/9] w-full rounded-xl border border-border bg-navy">
              <SafeImage
                src="/images/marketing/control-dashboard.webp"
                alt="Conceptual digital solar monitoring dashboard displaying generation telemetry — NMG Engineering marketing visual"
                width={1344}
                height={756}
                loading="lazy"
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="size-full object-cover"
              />
            </HoverImage>
          </div>
          <div className="space-y-3 lg:col-span-7">
            <Badge variant="outline" className="border-primary/40 text-primary-hover">
              End-to-End Engineering Capabilities
            </Badge>
            <h3 className="type-h4 font-bold text-navy">
              Precision System Sizing &amp; Smart Monitoring
            </h3>
            <p className="type-body max-w-[65ch] text-muted-foreground">
              From initial site load audits and inverter telemetry setup to Tier-1 panel
              supply and lifelong AMC support, every system is built for Nepal&apos;s
              climate and grid conditions.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {effectiveServices.slice(0, 6).map((service) => (
                <Badge key={service.id} variant="secondary">
                  {service.title}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
