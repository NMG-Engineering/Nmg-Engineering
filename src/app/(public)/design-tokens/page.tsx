import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";

export const metadata = buildMetadata({
  title: "Design Tokens (Temporary)",
  description: "Temporary design token, typography, and WCAG 2.2 AA contrast verification page.",
  path: "/design-tokens",
  noIndex: true,
});

const PALETTE_SWATCHES = [
  {
    name: "Navy (Brand / Secondary / Dark Variant)",
    token: "--navy / --secondary / --dark-navy",
    hex: "#0B1726",
    fg: "#FFFFFF",
    role: "Headings, body ink, dark sections, secondary surfaces",
  },
  {
    name: "Green (Primary CTA)",
    token: "--green / --primary / --ring",
    hex: "#16865B",
    fg: "#FFFFFF",
    role: "Primary CTA buttons, focus rings, active engineering accents",
  },
  {
    name: "Green Hover (WCAG AA Hover)",
    token: "--primary-hover",
    hex: "#106846",
    fg: "#FFFFFF",
    role: "Hover surface for white text on primary CTA",
  },
  {
    name: "Magenta (Sparing Accent)",
    token: "--magenta / --accent",
    hex: "#C81E7A",
    fg: "#FFFFFF",
    role: "Sparing highlights, badges, active indicator accents",
  },
  {
    name: "Light Grey (Muted Surface)",
    token: "--light-grey / --muted",
    hex: "#F4F6F8",
    fg: "#0B1726",
    role: "Alternating section bands and neutral containers",
  },
  {
    name: "White (Canvas)",
    token: "--background / --card",
    hex: "#FFFFFF",
    fg: "#0B1726",
    role: "Primary page background and card sheets",
  },
  {
    name: "Solar Gold (Optional Tertiary — NOT a CTA)",
    token: "--solar-gold",
    hex: "#E8A832",
    fg: "#0B1726",
    role: "Tertiary decorative highlight on dark navy only; never a CTA",
  },
] as const;

const TYPE_SCALE = [
  { label: "H1 (.type-h1)", className: "type-h1", formula: "clamp(2rem, 1.45rem + 2.4vw, 3.375rem)", font: "Plus Jakarta Sans" },
  { label: "H2 (.type-h2)", className: "type-h2", formula: "clamp(1.625rem, 1.3rem + 1.5vw, 2.5rem)", font: "Plus Jakarta Sans" },
  { label: "H3 (.type-h3)", className: "type-h3", formula: "clamp(1.375rem, 1.15rem + 0.95vw, 1.875rem)", font: "Plus Jakarta Sans" },
  { label: "H4 (.type-h4)", className: "type-h4", formula: "clamp(1.1875rem, 1.08rem + 0.45vw, 1.5rem)", font: "Plus Jakarta Sans" },
  { label: "H5 (.type-h5)", className: "type-h5", formula: "clamp(1.0625rem, 1rem + 0.25vw, 1.25rem)", font: "Plus Jakarta Sans" },
  { label: "H6 (.type-h6)", className: "type-h6", formula: "clamp(0.9375rem, 0.9rem + 0.15vw, 1.0625rem)", font: "Plus Jakarta Sans" },
  { label: "Body (.type-body)", className: "type-body", formula: "clamp(0.9375rem, 0.91rem + 0.12vw, 1.0625rem)", font: "Inter" },
  { label: "Caption (.type-caption)", className: "type-caption", formula: "clamp(0.75rem, 0.72rem + 0.1vw, 0.8125rem)", font: "Inter" },
] as const;

const CONTRAST_PAIRS = [
  { pair: "Navy Ink (#0B1726) on White (#FFFFFF)", ratio: "18.03:1", level: "AAA" },
  { pair: "Navy Ink (#0B1726) on Light Grey (#F4F6F8)", ratio: "16.64:1", level: "AAA" },
  { pair: "White (#FFFFFF) on Navy (#0B1726)", ratio: "18.03:1", level: "AAA" },
  { pair: "White (#FFFFFF) on Green Primary (#16865B)", ratio: "4.57:1", level: "AA" },
  { pair: "White (#FFFFFF) on Green Hover (#106846)", ratio: "6.79:1", level: "AA+" },
  { pair: "White (#FFFFFF) on Magenta Accent (#C81E7A)", ratio: "5.35:1", level: "AA" },
  { pair: "Muted Ink (#475569) on White (#FFFFFF)", ratio: "7.58:1", level: "AAA" },
  { pair: "Muted Ink (#475569) on Light Grey (#F4F6F8)", ratio: "6.99:1", level: "AA" },
  { pair: "Dark-Navy Muted (#CBD5E1) on Dark Navy (#0B1726)", ratio: "12.14:1", level: "AAA" },
  { pair: "Solar Gold (#E8A832) on Dark Navy (#0B1726)", ratio: "8.65:1", level: "AAA" },
] as const;

export default function DesignTokensPage() {
  if (process.env.VERCEL_ENV === "production") {
    notFound();
  }

  return (
    <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
      <header className="space-y-3 border-b border-border pb-6">
        <Badge variant="outline">Temporary Verification Route — Phase 02</Badge>
        <h1 className="type-h1 text-foreground">NMG Engineering Design Tokens</h1>
        <p className="type-body max-w-3xl text-muted-foreground">
          CSS-first Tailwind v4 token table (<code className="font-mono">globals.css @theme</code>),
          fluid <code className="font-mono">clamp()</code> type ladder, and WCAG 2.2 AA
          verified foreground/background pairs.
        </p>
      </header>

      <section aria-labelledby="palette-heading" className="space-y-6">
        <h2 id="palette-heading" className="type-h2 text-foreground">
          Brand &amp; Semantic Color Swatches
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PALETTE_SWATCHES.map((swatch) => (
            <Card key={swatch.name} className="overflow-hidden">
              <div
                className="flex h-24 items-end justify-between border-b border-border p-4"
                style={{ backgroundColor: swatch.hex, color: swatch.fg }}
              >
                <span className="font-mono text-sm font-semibold">{swatch.hex}</span>
                <span className="font-mono text-xs">{swatch.token}</span>
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="type-h5">{swatch.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="type-caption text-muted-foreground">{swatch.role}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="type-heading" className="space-y-6">
        <h2 id="type-heading" className="type-h2 text-foreground">
          Fluid Typography Scale
        </h2>
        <div className="divide-y divide-border rounded-xl border border-border bg-card">
          {TYPE_SCALE.map((step) => (
            <div key={step.label} className="grid gap-3 p-5 lg:grid-cols-12 lg:items-center">
              <div className="space-y-1 lg:col-span-4">
                <p className="font-mono text-xs font-semibold text-primary">{step.label}</p>
                <p className="font-mono text-xs text-muted-foreground">
                  {step.font} · {step.formula}
                </p>
              </div>
              <div className="lg:col-span-8">
                <p className={step.className}>N.M.G Engineering Solutions Pvt. Ltd.</p>
              </div>
            </div>
          ))}
          <div className="grid gap-3 p-5 lg:grid-cols-12 lg:items-center">
            <div className="space-y-1 lg:col-span-4">
              <p className="font-mono text-xs font-semibold text-primary">Mono (.font-mono)</p>
              <p className="font-mono text-xs text-muted-foreground">JetBrains Mono</p>
            </div>
            <div className="lg:col-span-8">
              <p className="font-mono text-sm text-foreground">
                +977 9844377399 · Lalbandi, Sarlahi, Nepal · 4.57:1 AA
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="contrast-heading" className="space-y-6">
        <h2 id="contrast-heading" className="type-h2 text-foreground">
          WCAG 2.2 AA Contrast Matrix
        </h2>
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted text-foreground">
              <tr>
                <th className="px-4 py-3 font-semibold">Foreground / Background Pair</th>
                <th className="px-4 py-3 font-semibold">Ratio</th>
                <th className="px-4 py-3 font-semibold">WCAG 2.2</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {CONTRAST_PAIRS.map((row) => (
                <tr key={row.pair}>
                  <td className="px-4 py-3 text-foreground">{row.pair}</td>
                  <td className="px-4 py-3 font-mono font-semibold text-primary">
                    {row.ratio}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="secondary">{row.level}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-labelledby="controls-heading" className="space-y-4">
        <h2 id="controls-heading" className="type-h2 text-foreground">
          Interactive Controls &amp; Focus Rings
        </h2>
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-muted p-6">
          <Button variant="default">Primary CTA (#16865B)</Button>
          <Button variant="secondary">Secondary Navy (#0B1726)</Button>
          <Button variant="outline">Outline Action</Button>
          <Badge className="bg-accent text-accent-foreground">
            Magenta Accent (#C81E7A)
          </Badge>
        </div>
      </section>
    </div>
  );
}
