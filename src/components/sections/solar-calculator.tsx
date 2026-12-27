"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Calculator, Leaf, Sun, Wallet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";

const TARIFF_NPR_PER_KWH = 10.5;
const GEN_KWH_PER_KW_MONTH = 130;
const TARGET_OFFSET_RATIO = 0.85;
const CO2_KG_PER_KWH = 0.7;
const SQFT_PER_KW = 100;

export function SolarCalculator() {
  const [monthlyBill, setMonthlyBill] = React.useState<string>("12000");
  const [roofArea, setRoofArea] = React.useState<string>("");

  const billValue = Math.max(0, Number(monthlyBill) || 0);
  const roofSqFt = Math.max(0, Number(roofArea) || 0);

  const estimatedMonthlyKwh = billValue / TARIFF_NPR_PER_KWH;
  const rawSystemKw = (estimatedMonthlyKwh * TARGET_OFFSET_RATIO) / GEN_KWH_PER_KW_MONTH;
  const roofMaxKw = roofSqFt > 0 ? roofSqFt / SQFT_PER_KW : Infinity;
  const effectiveSystemKw =
    billValue <= 0
      ? 0
      : Number(Math.max(1, Math.min(rawSystemKw, roofMaxKw)).toFixed(1));

  const roofLimited = roofSqFt > 0 && rawSystemKw > roofMaxKw;
  const estimatedMonthlySavings = Math.round(
    Math.min(
      billValue * TARGET_OFFSET_RATIO,
      effectiveSystemKw * GEN_KWH_PER_KW_MONTH * TARIFF_NPR_PER_KWH,
    ),
  );
  const estimatedCo2OffsetKg = Math.round(
    effectiveSystemKw * GEN_KWH_PER_KW_MONTH * 12 * CO2_KG_PER_KWH,
  );

  return (
    <section
      aria-labelledby="solar-calculator-heading"
      className="relative overflow-x-clip bg-dark-navy py-16 text-white sm:py-20 mesh-navy-gold"
    >
      <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <RevealOnScroll className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-white/15 bg-navy/85 p-6 shadow-2xl sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left: Interactive Inputs */}
          <div className="space-y-6 lg:col-span-6">
            <div className="space-y-2.5">
              <Badge className="gap-1.5 border border-solar-gold/40 bg-solar-gold/15 text-solar-gold">
                <Calculator className="size-3.5" aria-hidden="true" />
                <span>Solar Sizing &amp; ROI Estimator</span>
              </Badge>
              <h2 id="solar-calculator-heading" className="type-h2 font-bold text-white">
                Estimate Your Solar Savings
              </h2>
              <p className="type-body text-dark-navy-muted">
                Enter your monthly NEA electricity bill and optional rooftop area to
                preview indicative photovoltaic capacity and annual carbon offset.
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor="calc-monthly-bill" className="text-sm font-medium text-white">
                    Average Monthly Electricity Bill (NPR)
                  </Label>
                  <span className="font-mono text-xs text-solar-gold tabular-nums">
                    NPR {billValue.toLocaleString("en-US")}
                  </span>
                </div>
                <Input
                  id="calc-monthly-bill"
                  type="number"
                  min={0}
                  max={1000000}
                  step={500}
                  value={monthlyBill}
                  onChange={(e) => setMonthlyBill(e.target.value)}
                  className="min-h-11 border-white/25 bg-navy text-white placeholder:text-dark-navy-muted"
                />
                <input
                  type="range"
                  aria-label="Adjust monthly electricity bill slider"
                  min={1500}
                  max={100000}
                  step={500}
                  value={Math.min(Math.max(billValue, 1500), 100000)}
                  onChange={(e) => setMonthlyBill(e.target.value)}
                  className="h-2 w-full cursor-pointer accent-primary"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="calc-roof-area" className="text-sm font-medium text-white">
                  Roof Area (sq ft — optional)
                </Label>
                <Input
                  id="calc-roof-area"
                  type="number"
                  min={0}
                  max={500000}
                  step={50}
                  placeholder="e.g., 600"
                  value={roofArea}
                  onChange={(e) => setRoofArea(e.target.value)}
                  className="min-h-11 border-white/25 bg-navy text-white placeholder:text-dark-navy-muted"
                />
                {roofLimited && (
                  <p className="text-xs text-solar-gold">
                    System size capped at {effectiveSystemKw} kW based on available{" "}
                    {roofSqFt.toLocaleString("en-US")} sq ft roof footprint (~100 sq ft/kW).
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Right: Real-time Output Readout */}
          <div className="space-y-5 rounded-2xl border border-white/15 bg-white/5 p-5 sm:p-7 lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-solar-gold/30 bg-navy/85 p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-solar-gold/15 text-solar-gold">
                    <Sun className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-dark-navy-muted">
                    Recommended System Size
                  </span>
                </div>
                <output
                  htmlFor="calc-monthly-bill calc-roof-area"
                  data-testid="calc-system-size"
                  className="font-heading text-2xl font-bold text-white tabular-nums"
                >
                  {effectiveSystemKw.toFixed(1)} kW
                </output>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-navy/85 p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-solar-gold">
                    <Wallet className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-dark-navy-muted">
                    Estimated Monthly Savings
                  </span>
                </div>
                <output
                  htmlFor="calc-monthly-bill calc-roof-area"
                  data-testid="calc-monthly-savings"
                  className="font-heading text-2xl font-bold text-solar-gold tabular-nums"
                >
                  NPR {estimatedMonthlySavings.toLocaleString("en-US")}
                </output>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-navy/85 p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/20 text-solar-gold">
                    <Leaf className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-dark-navy-muted">
                    Estimated CO2 Offset
                  </span>
                </div>
                <output
                  htmlFor="calc-monthly-bill calc-roof-area"
                  data-testid="calc-co2-offset"
                  className="font-heading text-2xl font-bold text-white tabular-nums"
                >
                  {estimatedCo2OffsetKg.toLocaleString("en-US")} kg/yr
                </output>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-4 sm:flex-row sm:items-center">
              <p className="text-xs text-dark-navy-muted">
                *Estimates are indicative. Contact us for a precise site assessment.
              </p>
              <Button asChild size="lg" className="shrink-0">
                <Link href="/request-quotation?service=solar-system-installation">
                  <span>Request Site Assessment</span>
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
