import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HoverImage } from "@/components/ui/hover-image";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SafeImage } from "@/components/ui/safe-image";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-container";

const AMC_CHECKLIST = [
  {
    title: "Regular Inspection",
    detail:
      "Scheduled array health audits, string Voc/Isc diagnostics, and protective earthing checks.",
  },
  {
    title: "Timely Support",
    detail:
      "Priority technical dispatch across all 77 districts for inverter and switchgear fault resolution.",
  },
  {
    title: "Optimized Generation",
    detail:
      "Thorough module surface cleaning, shading diagnostics, and MPPT calibration.",
  },
  {
    title: "Hassle-Free",
    detail:
      "Planned preventive maintenance logs and service visits without operational disruption.",
  },
] as const;

export function AmcSpotlight() {
  return (
    <section
      aria-labelledby="amc-spotlight-heading"
      className="relative overflow-x-clip border-b border-border bg-muted py-16 sm:py-20 bg-dot-pattern"
    >
      <RevealOnScroll className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 rounded-3xl border border-border bg-dark-navy p-6 text-white shadow-xl sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12 mesh-navy-gold">
          <div className="relative lg:col-span-6">
            <HoverImage className="relative aspect-[16/10] w-full rounded-2xl border border-white/15 bg-navy shadow-2xl">
              <SafeImage
                src="/images/marketing/technician-amc.webp"
                alt="Conceptual solar technician inspecting PV array with digital tablet — NMG Engineering AMC marketing visual"
                width={1344}
                height={756}
                loading="lazy"
                sizes="(max-width: 1023px) 100vw, 48vw"
                className="size-full object-cover"
              />
            </HoverImage>

            <div className="mt-4 flex items-center justify-between gap-4 rounded-xl border border-solar-gold/30 bg-navy/95 p-3.5 sm:mt-0 sm:absolute sm:right-4 sm:bottom-4 sm:left-4">
              <div className="flex items-center gap-3">
                <SafeImage
                  src="/images/marketing/amc-badge.png"
                  alt="AMC Shield Badge Emblem — NMG Engineering marketing emblem"
                  width={56}
                  height={56}
                  loading="lazy"
                  className="size-12 shrink-0 object-contain sm:size-14"
                />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-solar-gold">
                    Solar Installation &amp; Maintenance
                  </p>
                  <p className="font-heading text-sm font-semibold text-white">
                    Structured Annual Maintenance Contracts
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2.5">
              <Badge className="border border-solar-gold/40 bg-solar-gold/15 text-solar-gold">
                Go Solar... Go Sustainable
              </Badge>
              <h2 id="amc-spotlight-heading" className="type-h2 font-bold text-white">
                Annual Maintenance Contracts (AMC)
              </h2>
              <p className="type-body max-w-[65ch] text-dark-navy-muted">
                Backed by a 95% client retention rate, our preventive AMC programs protect
                clean energy yield and equipment longevity across Nepal.
              </p>
            </div>

            <StaggerContainer className="grid gap-3 sm:grid-cols-2">
              {AMC_CHECKLIST.map((item) => (
                <StaggerItem key={item.title} className="h-full">
                  <div className="flex h-full items-start gap-3 rounded-xl border border-white/15 bg-navy/75 p-4">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-solar-gold/15 text-solar-gold">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-heading text-sm font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-dark-navy-muted">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <div className="pt-2">
              <Button
                asChild
                size="lg"
                variant="default"
                className="animate-pulse-halo"
              >
                <Link href="/request-quotation?service=solar-system-maintenance">
                  <span>Get AMC Quote</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
