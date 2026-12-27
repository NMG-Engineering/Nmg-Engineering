"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Award, ChevronDown, Globe2, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SafeImage } from "@/components/ui/safe-image";
import { VerificationRibbon } from "@/components/ui/verification-ribbon";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";
import { isPending } from "@/lib/content-verification";
import { DEFAULT_COMPANY_STATS, type CompanyStats } from "@/lib/supabase/queries";
import { cn } from "@/lib/utils";

export interface HeroProps {
  companyName: string;
  location?: string;
  phone?: string;
  headline?: string;
  subhead?: string;
  imageUrl?: string;
  imageAlt?: string;
  servicesCount?: number;
  companyStats?: CompanyStats;
  isProduction?: boolean;
}

const TARGET_HEADLINE = "POWERING NEPAL'S FUTURE.";
const SCRAMBLE_GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#+-/";

export function Hero({
  companyName,
  headline = TARGET_HEADLINE,
  subhead = "Clean Energy... Brighter Tomorrow. Engineered solar PV, electrical systems, solar water pumping, and AMC programs trusted across Nepal.",
  imageUrl = "/images/marketing/hero-solar-farm.webp",
  imageAlt = "Conceptual solar photovoltaic farm in the Terai plains of Nepal at sunrise — NMG Engineering marketing visual",
  servicesCount,
  companyStats = DEFAULT_COMPANY_STATS,
  isProduction = false,
}: HeroProps) {
  const shouldReduceMotion = useReducedMotionSafe();
  const headlineSpanRef = React.useRef<HTMLSpanElement>(null);
  const ctaRef = React.useRef<HTMLDivElement>(null);
  const allVerified = companyStats.all_verified;

  const trustHighlights = [
    {
      label: "Industry Heritage",
      value: `${companyStats.years_experience}+ Years Serving Nepal`,
      icon: Award,
      pending: false,
    },
    {
      label: "Proven Track Record",
      value: `${companyStats.installations_count}+ Installations Completed`,
      icon: ShieldCheck,
      pending: isPending("stats.installations_count", { allVerified }),
    },
    {
      label: "National Footprint",
      value: `All ${companyStats.districts_served} Districts Covered`,
      icon: Globe2,
      pending: isPending("stats.districts_served", { allVerified }),
    },
  ] as const;

  React.useEffect(() => {
    const el = headlineSpanRef.current;
    if (!el || shouldReduceMotion) return;

    let cancelled = false;
    let killTween: (() => void) | null = null;

    const timer = window.setTimeout(async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || !headlineSpanRef.current) return;

      const proxy = { progress: 0 };
      const tween = gsap.to(proxy, {
        progress: 1,
        duration: 0.55,
        ease: "power2.out",
        onUpdate: () => {
          const revealed = Math.floor(proxy.progress * headline.length);
          el.textContent = headline
            .split("")
            .map((ch, idx) => {
              if (ch === " " || ch === "'" || ch === ".") return ch;
              if (idx <= revealed) return ch;
              return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)];
            })
            .join("");
        },
        onComplete: () => {
          el.textContent = headline;
        },
      });
      killTween = () => tween.kill();
    }, 350);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      killTween?.();
      el.textContent = headline;
    };
  }, [headline, shouldReduceMotion]);

  const handleMagneticMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !ctaRef.current) return;
    const rect = ctaRef.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    ctaRef.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMagneticLeave = () => {
    if (!ctaRef.current) return;
    ctaRef.current.style.transform = "translate3d(0, 0, 0)";
  };

  return (
    <section
      aria-labelledby="hero-heading"
      data-reduced-motion={shouldReduceMotion ? "true" : "false"}
      className="relative flex min-h-[calc(100dvh-4.5rem)] items-center overflow-hidden bg-dark-navy text-white"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <SafeImage
          src={imageUrl}
          alt={imageAlt}
          width={1344}
          height={756}
          priority
          fetchPriority="high"
          sizes="100vw"
          className={cn(
            "size-full object-cover object-center",
            !shouldReduceMotion && "animate-kenburns",
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/82 to-navy/55" />
        <div className="absolute inset-0 bg-gradient-to-tr from-navy via-transparent to-solar-gold/15" />
        <div className="film-grain absolute inset-0" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="max-w-3xl space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge className="border border-white/20 bg-navy/85 text-white">
              {companyName}
            </Badge>
            <Badge
              variant="outline"
              className="border-solar-gold/50 bg-navy/85 text-solar-gold"
            >
              Go Solar... Go Sustainable
            </Badge>
          </div>

          <h1
            id="hero-heading"
            aria-label={headline}
            className="type-h1 text-white"
          >
            <span className="sr-only">{headline}</span>
            <span
              ref={headlineSpanRef}
              aria-hidden="true"
              className="block tracking-tight"
            >
              {headline}
            </span>
          </h1>

          <p className="type-body max-w-[65ch] text-lg text-dark-navy-muted sm:text-xl">
            {subhead}
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
            <div
              ref={ctaRef}
              onMouseMove={handleMagneticMove}
              onMouseLeave={handleMagneticLeave}
              className="transition-transform duration-150 ease-out"
            >
              <Button asChild size="lg" variant="default" className="w-full sm:w-auto">
                <Link href="/request-quotation">
                  <span>Request a Quotation</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>

            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/35 bg-navy/75 text-white hover:bg-white/20 hover:text-white"
            >
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>

        <RevealOnScroll
          immediate
          className="mt-12 grid gap-3 rounded-2xl border border-white/15 bg-navy/90 p-4 shadow-xl sm:grid-cols-3 lg:mt-16 lg:gap-6 lg:p-6"
        >
          {trustHighlights.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                className={cn(
                  "flex flex-col justify-between gap-2.5 rounded-xl border border-white/10 bg-white/5 p-3.5",
                  idx === 0 && "border-solar-gold/35",
                )}
              >
                <div className="flex items-center gap-3.5">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/25 text-solar-gold">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-xs tracking-wider text-dark-navy-muted uppercase">
                      {item.label}
                    </p>
                    <p className="mt-0.5 font-heading text-sm font-semibold text-white">
                      {item.value}
                    </p>
                  </div>
                </div>
                <VerificationRibbon pending={item.pending} isProduction={isProduction} />
              </div>
            );
          })}
        </RevealOnScroll>

        {typeof servicesCount === "number" && servicesCount > 0 && (
          <p className="mt-3 font-mono text-xs text-dark-navy-muted">
            {servicesCount} Confirmed Engineering Service Lines Active
          </p>
        )}
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-4 left-0 z-10 hidden justify-center sm:flex"
      >
        <div
          className={cn(
            "inline-flex size-9 items-center justify-center rounded-full border border-white/25 bg-navy/70 text-solar-gold",
            !shouldReduceMotion && "animate-bounce",
          )}
        >
          <ChevronDown className="size-4" />
        </div>
      </div>
    </section>
  );
}
