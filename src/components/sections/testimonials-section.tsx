"use client";

import * as React from "react";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Factory,
  Home,
  Landmark,
  Quote,
  Sprout,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { VerificationRibbon } from "@/components/ui/verification-ribbon";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";
import { isPending } from "@/lib/content-verification";
import { cn } from "@/lib/utils";

export interface TestimonialItem {
  id: string;
  author_name: string;
  company?: string | null;
  location?: string | null;
  quote: string;
  is_verified?: boolean;
}

interface TestimonialsSectionProps {
  testimonials?: TestimonialItem[];
  allVerified?: boolean;
  isProduction?: boolean;
}

const REACH_SECTORS = [
  { label: "Residential", icon: Home },
  { label: "Commercial", icon: Building2 },
  { label: "Agricultural", icon: Sprout },
  { label: "Industrial", icon: Factory },
  { label: "Government", icon: Landmark },
] as const;

const SAMPLE_TESTIMONIAL_CARDS: TestimonialItem[] = [
  {
    id: "sample-testimonial-1",
    author_name: "Sample Layout Card — Verified Client Quote Slot",
    company: "Publish real quotes with written permission",
    location: "Nepal",
    quote:
      "Verified customer feedback will display here once approved in the Supabase testimonials table with written client consent.",
    is_verified: false,
  },
  {
    id: "sample-testimonial-2",
    author_name: "Sample Layout Card — Commercial Partner Slot",
    company: "Publish real quotes with written permission",
    location: "All 77 Districts",
    quote:
      "Authentic reviews from commercial, agricultural, and residential solar systems will populate here automatically after admin approval.",
    is_verified: false,
  },
];

export function TestimonialsSection({
  testimonials,
  allVerified = false,
  isProduction = false,
}: TestimonialsSectionProps) {
  const shouldReduceMotion = useReducedMotionSafe();
  const [activeIndex, setActiveIndex] = React.useState(0);

  const hasApprovedTestimonials = Boolean(
    testimonials && testimonials.length > 0,
  );
  const items = hasApprovedTestimonials ? testimonials! : SAMPLE_TESTIMONIAL_CARDS;
  const count = items.length;
  const active = items[activeIndex % count];
  const pending = isPending(`testimonial:${active.id}`, {
    allVerified,
    entityVerified: active.is_verified ?? hasApprovedTestimonials,
  });

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="overflow-x-clip border-b border-border bg-muted py-16 sm:py-20 bg-dot-pattern"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-2">
            <p className="type-caption font-mono uppercase tracking-wider text-accent">
              Our Reach &amp; Client Feedback
            </p>
            <h2 id="testimonials-heading" className="type-h2 font-bold text-navy">
              Trusted Across Every Corner of Nepal
            </h2>
          </div>
          <Badge variant="outline" className="w-fit border-primary/40 text-primary-hover">
            Nationwide Sector Coverage
          </Badge>
        </div>

        {/* Category Marquee (Our Reach) */}
        <div
          data-marquee={shouldReduceMotion ? "static" : "motion"}
          aria-label="Our Reach — sectors served"
          className="mt-8 overflow-hidden rounded-2xl border border-border bg-card py-4 shadow-xs"
        >
          <div
            className={cn(
              "flex gap-4 px-4",
              shouldReduceMotion ? "flex-wrap" : "w-max animate-marquee",
            )}
          >
            {REACH_SECTORS.map((sector) => {
              const Icon = sector.icon;
              return (
                <div
                  key={sector.label}
                  className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-muted/70 px-4 py-2 text-sm font-medium text-navy"
                >
                  <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <span>{sector.label}</span>
                </div>
              );
            })}
            {!shouldReduceMotion &&
              REACH_SECTORS.map((sector) => {
                const Icon = sector.icon;
                return (
                  <div
                    key={`${sector.label}-dup`}
                    aria-hidden="true"
                    className="flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-muted/70 px-4 py-2 text-sm font-medium text-navy"
                  >
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-primary/10 text-primary">
                      <Icon className="size-4" />
                    </span>
                    <span>{sector.label}</span>
                  </div>
                );
              })}
          </div>
        </div>

        <div className="mt-6">
          <Card className="border-border bg-card shadow-xs">
            <CardContent className="flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Quote className="size-5" aria-hidden="true" />
                  </span>
                  <VerificationRibbon pending={pending} isProduction={isProduction} />
                </div>
                <p className="type-h4 max-w-[68ch] font-normal text-navy">
                  &ldquo;{active.quote}&rdquo;
                </p>
                <p className="type-caption font-medium text-muted-foreground">
                  {active.author_name}
                  {active.company ? ` — ${active.company}` : ""}
                  {active.location ? `, ${active.location}` : ""}
                </p>
              </div>

              {count > 1 && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + count) % count)
                    }
                    aria-label="Previous testimonial"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border bg-muted text-foreground hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronLeft className="size-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % count)}
                    aria-label="Next testimonial"
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl border border-border bg-muted text-foreground hover:bg-muted/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <ChevronRight className="size-4" aria-hidden="true" />
                  </button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </RevealOnScroll>
    </section>
  );
}
