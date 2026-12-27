import {
  Award,
  Briefcase,
  CheckCircle2,
  Cpu,
  Globe2,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SafeImage } from "@/components/ui/safe-image";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-container";

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
}

interface WhyChooseProps {
  items?: WhyChooseItem[];
}

const DEFAULT_WHY_CHOOSE: WhyChooseItem[] = [
  {
    id: "proven-experience",
    title: "5 Years of Proven Experience",
    description:
      "Half a decade of navigating Nepal's unique energy challenges with tailored, robust solutions.",
  },
  {
    id: "nationwide-coverage",
    title: "Nationwide Service Coverage",
    description:
      "Proudly serving all 77 districts, ensuring no community is left behind in the clean energy transition.",
  },
  {
    id: "certified-team",
    title: "Certified Quality Team",
    description:
      "Our engineers and technicians are rigorously trained, safety-certified, and committed to international installation standards.",
  },
  {
    id: "client-retention",
    title: "95% Client Retention",
    description:
      "Our clients return to us for maintenance and upgrades because we deliver on our promises, every single time.",
  },
  {
    id: "end-to-end-pm",
    title: "End-to-End Project Management",
    description:
      "From initial site survey and design to supply, installation, and after-sales support, we handle it all.",
  },
  {
    id: "premium-equipment",
    title: "Premium Equipment Supply",
    description:
      "We only partner with Tier-1 global manufacturers to ensure your system lasts for decades, not just years.",
  },
];

const BUSINESS_MODEL_STREAMS = [
  {
    number: "01",
    title: "Solar Installations",
    detail:
      "Turnkey hybrid, on-grid, institutional, and municipal solar PV deployments.",
  },
  {
    number: "02",
    title: "Inverter, Battery & Panel Sales",
    detail:
      "Genuine photovoltaic modules, hybrid/grid-tie inverters, and lithium or tubular batteries.",
  },
  {
    number: "03",
    title: "Energy Audit Service Fees",
    detail:
      "Load profiling, power factor correction studies, and solar ROI optimization planning.",
  },
  {
    number: "04",
    title: "Annual Maintenance Contracts (AMC)",
    detail:
      "Scheduled preventive cleaning, diagnostics, and prioritized engineering dispatch.",
  },
] as const;

const CARD_ICONS = [Award, Globe2, ShieldCheck, CheckCircle2, Wrench, Cpu] as const;

export function WhyChoose({ items }: WhyChooseProps) {
  const displayItems = items && items.length > 0 ? items : DEFAULT_WHY_CHOOSE;

  return (
    <section
      aria-labelledby="why-choose-heading"
      className="relative overflow-x-clip border-b border-border bg-background py-16 text-foreground sm:py-20 bg-topo-pattern"
    >
      <RevealOnScroll className="relative z-10 mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <div>
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div className="max-w-2xl space-y-2">
              <p className="type-caption font-mono uppercase tracking-wider text-primary-hover">
                Why Choose Us
              </p>
              <h2 id="why-choose-heading" className="type-h2 font-bold text-navy">
                Engineering-First Standards &amp; 5-Years-Plus Team
              </h2>
            </div>

            <div className="inline-flex items-center gap-3 rounded-2xl border border-border bg-muted px-4 py-2.5">
              <SafeImage
                src="/images/marketing/leaf-bolt-icon.png"
                alt="Clean green energy leaf and bolt 3D icon — NMG Engineering marketing icon"
                width={40}
                height={40}
                loading="lazy"
                className="size-10 shrink-0 object-contain"
              />
              <span className="font-mono text-xs font-medium text-navy">
                Go Solar... Go Sustainable
              </span>
            </div>
          </div>

          <StaggerContainer className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {displayItems.map((item, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <StaggerItem key={item.id} className="h-full">
                  <Card className="group h-full border-border bg-card shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md">
                    <CardHeader className="space-y-3">
                      <div className="inline-flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                        {idx === 0 ? (
                          <SafeImage
                            src="/images/marketing/leaf-bolt-icon.png"
                            alt=""
                            width={28}
                            height={28}
                            loading="lazy"
                            className="size-7 object-contain"
                          />
                        ) : (
                          <Icon className="size-5" aria-hidden="true" />
                        )}
                      </div>
                      <CardTitle className="type-h5 font-bold text-navy">
                        {item.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="type-body max-w-[65ch] text-muted-foreground">
                        {item.description}
                      </p>
                    </CardContent>
                  </Card>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>

        {/* Our Business Model / Revenue Streams */}
        <div
          aria-labelledby="business-model-heading"
          className="rounded-3xl border border-border bg-muted/70 p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div className="space-y-1.5">
              <Badge variant="outline" className="gap-1.5 border-primary/40 text-primary-hover">
                <Briefcase className="size-3.5" aria-hidden="true" />
                <span>Our Business Model</span>
              </Badge>
              <h3 id="business-model-heading" className="type-h3 font-bold text-navy">
                Four Core Engineering Revenue Streams
              </h3>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {BUSINESS_MODEL_STREAMS.map((stream) => (
              <div
                key={stream.number}
                className="rounded-2xl border border-border bg-card p-5 shadow-xs"
              >
                <span className="font-mono text-xs font-bold text-primary-hover">
                  {stream.number}
                </span>
                <p className="mt-1.5 font-heading text-base font-bold text-navy">
                  {stream.title}
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {stream.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
