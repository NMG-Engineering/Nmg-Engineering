import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import type { SiteSettingsData } from "@/lib/supabase/queries";

interface ContactCtaProps {
  settings: SiteSettingsData;
}

/**
 * Conversion banner on the homepage. Deliberately omits inline phone/email/address
 * blocks so contact details live exclusively in the footer and the single sticky CTA.
 */
export function ContactCta({ settings }: ContactCtaProps) {
  return (
    <section
      aria-labelledby="contact-cta-heading"
      className="overflow-x-clip bg-muted py-16 sm:py-20"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-dark-navy p-8 text-white shadow-xl sm:p-12 mesh-navy-gold">
          <div className="film-grain pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2.5">
              <p className="type-caption font-mono uppercase tracking-wider text-solar-gold">
                Clean Energy... Brighter Tomorrow.
              </p>
              <h2 id="contact-cta-heading" className="type-h2 text-white">
                Discuss Your Solar or Electrical Requirement
              </h2>
              <p className="type-body text-dark-navy-muted">
                Partner with {settings.companyName} for engineered PV supply, installation,
                water pumping, electrical distribution, or structured AMC coverage.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button asChild size="lg" variant="default">
                <Link href="/request-quotation">
                  <span>Request a Quotation</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
              >
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
