import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { Separator } from "@/components/ui/separator";
import { SITE_CONFIG } from "@/lib/seo/site";
import type { ServiceSummary, SiteSettingsData } from "@/lib/supabase/queries";
import { NmgLogo } from "./nmg-logo";

interface SiteFooterProps {
  settings?: SiteSettingsData;
  services?: ServiceSummary[];
}

export function SiteFooter({ settings, services = [] }: SiteFooterProps) {
  const companyName = settings?.companyName ?? SITE_CONFIG.legalName;
  const location = settings?.location ?? SITE_CONFIG.location;
  const phone = settings?.phone ?? SITE_CONFIG.phone;
  const whatsapp = settings?.whatsapp ?? SITE_CONFIG.whatsapp;
  const email = settings?.email ?? SITE_CONFIG.email;

  const serviceItems =
    services.length > 0
      ? services.map((s) => ({ label: s.title, href: `/services/${s.slug}` }))
      : SITE_CONFIG.services.map((title) => ({ label: title, href: "/services" }));

  return (
    <footer className="bg-dark-navy text-dark-navy-foreground">
      <RevealOnScroll
        viewportMargin="0px"
        className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8"
      >
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <NmgLogo variant="plate" height={40} />
            <p className="text-sm font-medium text-white">{companyName}</p>
            <p className="type-caption text-dark-navy-muted">
              Solar energy &amp; electrical engineering solutions based in {location}.
            </p>
          </div>

          <div>
            <h2 className="type-h6 text-white">Services</h2>
            <ul className="mt-3 space-y-1 text-sm text-dark-navy-muted">
              {serviceItems.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-11 items-center rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0 lg:py-1"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="type-h6 text-white">Contact</h2>
            <ul className="mt-3 space-y-2 text-sm text-dark-navy-muted">
              <li className="flex items-start gap-2">
                <Phone className="mt-2.5 size-4 shrink-0 text-solar-gold lg:mt-0.5" aria-hidden="true" />
                <span>
                  Phone / WhatsApp:{" "}
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0"
                  >
                    {phone}
                  </a>
                  {whatsapp !== phone ? ` (WhatsApp: ${whatsapp})` : ""}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-2.5 size-4 shrink-0 text-solar-gold lg:mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${email}`}
                  className="inline-flex min-h-11 items-center break-all underline-offset-4 hover:text-white hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0"
                >
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-solar-gold" aria-hidden="true" />
                <span>{location}</span>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="type-h6 text-white">Legal &amp; Company</h2>
            <ul className="mt-3 space-y-1 text-sm text-dark-navy-muted">
              <li>
                <Link
                  href="/about"
                  className="inline-flex min-h-11 min-w-11 items-center rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0 lg:min-w-0 lg:py-1"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/resources"
                  className="inline-flex min-h-11 min-w-11 items-center rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0 lg:min-w-0 lg:py-1"
                >
                  Resources &amp; Downloads
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="inline-flex min-h-11 min-w-11 items-center rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0 lg:min-w-0 lg:py-1"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="inline-flex min-h-11 min-w-11 items-center rounded-sm transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0 lg:min-w-0 lg:py-1"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-white/15" />

        <div className="flex flex-col gap-2 text-xs text-dark-navy-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getUTCFullYear()} {companyName}. All rights reserved.
          </p>
          <p>{location}</p>
        </div>
      </RevealOnScroll>
    </footer>
  );
}
