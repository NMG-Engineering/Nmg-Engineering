import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Globe2,
  GraduationCap,
  Milestone,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HoverImage } from "@/components/ui/hover-image";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SafeImage } from "@/components/ui/safe-image";
import { VerificationRibbon } from "@/components/ui/verification-ribbon";
import { isPending } from "@/lib/content-verification";
import type { SiteSettingsData } from "@/lib/supabase/queries";

interface AboutSectionProps {
  settings: SiteSettingsData;
  isProduction?: boolean;
}

export const CO_FOUNDERS = [
  {
    name: "Er. Pushparaj Kandel",
    role: "Co-Founder",
    credentials: "Electrical and Electronics Engineer, KU2021",
    focus: "Engineering-first approach in solar PV architecture, hybrid systems, and industrial power planning.",
  },
  {
    name: "Er. Nitesh Kumar Mandal",
    role: "Co-Founder",
    credentials: "Electrical and Electronics Engineer, KU2021",
    focus: "System commissioning, load audits, grid synchronization, and nationwide execution oversight.",
  },
] as const;

export const VISION_TIMELINE = [
  {
    year: "2023",
    title: "Foundation & Market Entry",
    description: "Established as a premium provider.",
  },
  {
    year: "2027",
    title: "Expansion & Diversification",
    description:
      "Nationwide operations, partnerships with factories, schools, and hospitals.",
  },
  {
    year: "2031",
    title: "Market Leadership & Innovation",
    description:
      "Proprietary energy-monitoring solutions, large-scale industrial projects.",
  },
] as const;

export function AboutSection({ settings, isProduction = false }: AboutSectionProps) {
  const stats = settings.companyStats;
  const allVerified = stats.all_verified;

  const companyStatsCards = [
    {
      value: `${stats.years_experience}+`,
      label: "Years of Excellence",
      detail: "Serving Nepal since 2021",
      icon: Award,
      pending: false,
    },
    {
      value: `${stats.installations_count}+`,
      label: "Successful Installations",
      detail: "Residential & Commercial",
      icon: CheckCircle2,
      pending: isPending("stats.installations_count", { allVerified }),
    },
    {
      value: `${stats.repeat_rate_pct}%`,
      label: "Repeat Client Rate",
      detail: "Trusted by businesses across Nepal",
      icon: Compass,
      pending: isPending("stats.repeat_rate_pct", { allVerified }),
    },
    {
      value: `${stats.districts_served}`,
      label: "Districts Covered",
      detail: stats.service_areas_text,
      icon: Globe2,
      pending: isPending("stats.districts_served", { allVerified }),
    },
  ] as const;

  return (
    <section
      aria-labelledby="about-heading"
      className="overflow-x-clip border-b border-border bg-background py-16 sm:py-20 bg-topo-pattern"
    >
      <RevealOnScroll className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        {/* 4 Stats Counter Row */}
        <div
          aria-label="Company track record metrics"
          className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          {companyStatsCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-border bg-card p-5 shadow-xs transition-shadow hover:shadow-md"
              >
                <div className="flex items-start gap-4">
                  <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-3xl font-bold tracking-tight text-navy">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-semibold text-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{stat.detail}</p>
                  </div>
                </div>
                <VerificationRibbon pending={stat.pending} isProduction={isProduction} />
              </div>
            );
          })}
        </div>

        {/* Rich Narrative + Visual */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-6 rounded-2xl border border-border bg-muted/60 p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-accent text-accent-foreground">
                  About Us
                </Badge>
                <Badge variant="outline">{settings.companyName}</Badge>
              </div>
              <h2 id="about-heading" className="type-h2 font-bold text-navy">
                Engineering-First Solar &amp; Electrical Leadership
              </h2>
              <p className="type-body max-w-[70ch] text-foreground/90">
                For over 5 years, NMG Engineering Solutions has been the trusted partner
                for solar and electrical infrastructure across Nepal. From our
                headquarters in Lalbandi-07, Sarlahi, we have empowered hundreds of
                homes, businesses, and agricultural projects with reliable,
                high-efficiency energy solutions. Our team of certified electrical
                engineers and solar technicians is dedicated to delivering end-to-end
                services—from premium equipment supply to precision installation and
                lifelong maintenance. We don&apos;t just install panels; we build
                long-term relationships, evidenced by our 95% repeat client rate and
                positive feedback from every corner of the country.
              </p>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <ShieldCheck className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-navy">
                      Engineering-first approach
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Built by Kathmandu University electrical engineers
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-xl border border-border bg-card p-3.5">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Award className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-navy">
                      5-Years-Plus Experienced Team
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Field-proven across hospitals, schools &amp; municipalities
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Button asChild variant="default">
                <Link href="/about">
                  <span>About NMG Engineering</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-border bg-dark-navy p-6 text-white lg:col-span-5">
            <HoverImage className="aspect-[16/10] w-full rounded-xl border border-white/15 bg-navy">
              <SafeImage
                src="/images/marketing/hero-solar-farm.webp"
                alt="Conceptual clean energy solar landscape illustrating NMG Engineering vision — marketing visual"
                width={1344}
                height={756}
                loading="lazy"
                sizes="(max-width: 1023px) 100vw, 42vw"
                className="size-full object-cover"
              />
            </HoverImage>

            <div className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="font-mono text-xs uppercase tracking-wider text-solar-gold">
                Headquarters &amp; Coverage
              </p>
              <p className="text-sm text-dark-navy-muted">
                Headquartered in Lalbandi-07, Sarlahi with field engineering teams
                serving hospitals, municipalities, factories, farms, and homes
                nationwide.
              </p>
            </div>
          </div>
        </div>

        {/* Co-Founders + 2023–2027–2031 Vision Timeline */}
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center gap-2">
              <GraduationCap className="size-5 text-primary" aria-hidden="true" />
              <h3 className="type-h4 font-bold text-navy">Co-Founders</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {CO_FOUNDERS.map((founder) => (
                <div
                  key={founder.name}
                  className="rounded-2xl border border-border bg-card p-5 shadow-xs"
                >
                  <Badge variant="secondary" className="mb-2">
                    {founder.role}
                  </Badge>
                  <p className="font-heading text-lg font-bold text-navy">
                    {founder.name}
                  </p>
                  <p className="mt-1 text-xs font-medium text-primary-hover">
                    {founder.credentials}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-muted-foreground">
                    {founder.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <div className="flex items-center gap-2">
              <Milestone className="size-5 text-primary" aria-hidden="true" />
              <h3 className="type-h4 font-bold text-navy">
                Growth Roadmap &amp; Vision (2023 – 2031)
              </h3>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {VISION_TIMELINE.map((item) => (
                <div
                  key={item.year}
                  className="flex flex-col justify-between rounded-2xl border border-border bg-muted/50 p-4"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-navy px-2.5 py-0.5 font-mono text-xs font-bold text-solar-gold">
                      {item.year}
                    </span>
                    <p className="mt-2.5 font-heading text-sm font-bold text-navy">
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
