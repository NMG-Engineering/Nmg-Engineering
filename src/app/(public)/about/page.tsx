import Link from "next/link";
import { ArrowRight, Award, GraduationCap, Milestone, ShieldCheck } from "lucide-react";
import { CO_FOUNDERS, VISION_TIMELINE } from "@/components/sections/about-section";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";

export const metadata = buildMetadata({
  title: "About",
  description: `Learn about ${SITE_CONFIG.legalName}, our co-founders, engineering-first approach, and 2023–2031 vision from ${SITE_CONFIG.location}.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-7xl space-y-14 px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      <header className="max-w-3xl space-y-4">
        <Badge variant="secondary">{SITE_CONFIG.location}</Badge>
        <h1 className="type-h1 font-bold text-navy">About {SITE_CONFIG.legalName}</h1>
        <p className="type-body text-muted-foreground">
          For over 5 years, {SITE_CONFIG.legalName} has delivered engineering-first solar
          PV systems, backup power solutions, electrical works, energy audits, and
          agricultural solar pumping from our headquarters in {SITE_CONFIG.location}.
        </p>

        <div className="flex flex-wrap gap-3 pt-1">
          <Badge variant="outline" className="gap-1.5 border-primary/40 text-primary-hover">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            <span>Engineering-first approach</span>
          </Badge>
          <Badge variant="outline" className="gap-1.5 border-primary/40 text-primary-hover">
            <Award className="size-3.5" aria-hidden="true" />
            <span>5-Years-Plus Experienced Team</span>
          </Badge>
        </div>
      </header>

      <section aria-labelledby="founders-heading" className="space-y-6">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="size-6 text-primary" aria-hidden="true" />
          <h2 id="founders-heading" className="type-h2 font-bold text-navy">
            Founding Engineering Leadership
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {CO_FOUNDERS.map((founder) => (
            <Card key={founder.name} className="bg-card shadow-xs">
              <CardHeader className="space-y-2">
                <Badge variant="secondary" className="w-fit">
                  {founder.role}
                </Badge>
                <CardTitle className="type-h4 font-bold text-navy">
                  {founder.name}
                </CardTitle>
                <p className="text-sm font-medium text-primary-hover">
                  {founder.credentials}
                </p>
              </CardHeader>
              <CardContent>
                <p className="type-body text-muted-foreground">{founder.focus}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="vision-heading" className="space-y-6">
        <div className="flex items-center gap-2.5">
          <Milestone className="size-6 text-primary" aria-hidden="true" />
          <h2 id="vision-heading" className="type-h2 font-bold text-navy">
            Vision &amp; Growth Roadmap (2023 – 2031)
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {VISION_TIMELINE.map((step) => (
            <Card key={step.year} className="border-border bg-muted/40">
              <CardHeader>
                <span className="inline-flex w-fit rounded-full bg-navy px-3 py-1 font-mono text-xs font-bold text-solar-gold">
                  {step.year}
                </span>
                <CardTitle className="type-h5 pt-2 font-bold text-navy">
                  {step.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="type-body text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3 border-t border-border pt-6">
        <Button asChild size="lg">
          <Link href="/projects">
            <span>View Verified Projects</span>
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/request-quotation">Request a Quotation</Link>
        </Button>
      </div>
    </article>
  );
}
