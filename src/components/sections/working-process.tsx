"use client";

import * as React from "react";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-container";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";

export interface ProcessStepItem {
  step: string;
  title: string;
  description: string;
}

interface WorkingProcessProps {
  steps?: ProcessStepItem[];
}

const DEFAULT_PROCESS_STEPS: ProcessStepItem[] = [
  {
    step: "01",
    title: "Site Survey & Load Audit",
    description:
      "Assess roof or borehole parameters, shading horizon, and daily kWh or agricultural flow demands.",
  },
  {
    step: "02",
    title: "System Design & BoM",
    description:
      "Engineer array string sizing, inverter or VFD pump ratings, and transparent specification quotations.",
  },
  {
    step: "03",
    title: "Tier-1 Supply & QC",
    description:
      "Inspect Tier-1 modules, hot-dip galvanized structures, SPD protection gear, and cabling prior to dispatch.",
  },
  {
    step: "04",
    title: "Installation & Earthing",
    description:
      "Execute precision anchoring, weatherproof conduit routing, inverter commissioning, and dedicated earth pits.",
  },
  {
    step: "05",
    title: "Testing & Net Metering",
    description:
      "Verify insulation resistance, Voc/Isc readings, RCCB trip behavior, and grid synchronization documentation.",
  },
  {
    step: "06",
    title: "Lifelong AMC Support",
    description:
      "Provide scheduled preventive servicing, thermal checks, and responsive technical diagnostics nationwide.",
  },
];

export function WorkingProcess({ steps }: WorkingProcessProps) {
  const shouldReduceMotion = useReducedMotionSafe();
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [drawn, setDrawn] = React.useState(false);
  const displaySteps = steps && steps.length > 0 ? steps : DEFAULT_PROCESS_STEPS;

  React.useEffect(() => {
    if (shouldReduceMotion) return;
    const el = trackRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -80px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const lineDrawn = shouldReduceMotion || drawn;

  return (
    <section
      aria-labelledby="working-process-heading"
      className="overflow-x-clip border-b border-border bg-background py-16 sm:py-20 bg-topo-pattern"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl space-y-2">
          <p className="type-caption font-mono uppercase tracking-wider text-primary-hover">
            Working Process
          </p>
          <h2 id="working-process-heading" className="type-h2 font-bold text-navy">
            Six-Stage Engineering Delivery
          </h2>
        </div>

        <div ref={trackRef} aria-hidden="true" className="mt-6 hidden lg:block">
          <svg viewBox="0 0 1200 24" className="h-6 w-full" fill="none">
            <path
              d="M12 12 H1188"
              stroke="rgba(11, 23, 38, 0.12)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              d="M12 12 H1188"
              stroke="#16865B"
              strokeWidth="3"
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray={100}
              strokeDashoffset={lineDrawn ? 0 : 100}
              style={{
                transition: shouldReduceMotion
                  ? "none"
                  : "stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
            {[12, 245, 480, 715, 950, 1188].map((cx) => (
              <circle
                key={cx}
                cx={cx}
                cy="12"
                r="6"
                fill="#E8A832"
                stroke="#0B1726"
                strokeWidth="2"
              />
            ))}
          </svg>
        </div>

        <StaggerContainer className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {displaySteps.map((item) => (
            <StaggerItem key={item.step} className="h-full">
              <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-5 shadow-xs transition-shadow hover:shadow-md">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-semibold text-primary-hover">
                      STEP {item.step}
                    </span>
                    <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  </div>
                  <h3 className="type-h5 mt-3 font-bold text-navy">{item.title}</h3>
                  <p className="type-body mt-2 max-w-[65ch] text-muted-foreground">
                    {item.description}
                  </p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </RevealOnScroll>
    </section>
  );
}
