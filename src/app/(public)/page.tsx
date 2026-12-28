import {
  AmcSpotlight,
  AboutSection,
  ContactCta,
  CoreServices,
  FaqsSection,
  FeaturedProjects,
  Hero,
  ProductsSection,
  ServiceHighlights,
  SolarCalculator,
  TestimonialsSection,
  WhyChoose,
  WorkingProcess,
} from "@/components/sections";
import { JsonLd } from "@/components/seo/json-ld";
import { SectionDivider } from "@/components/ui/section-divider";
import { CONFIRMED_PROJECTS } from "@/lib/data/confirmed-projects";
import { DEFAULT_FAQS } from "@/lib/data/default-faqs";
import { isStrictProductionGate } from "@/lib/content-verification";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildFaqSchema } from "@/lib/seo/structured-data";
import {
  getApprovedHomeTestimonials,
  getPublicHomeData,
  getVerifiedHomeProjects,
} from "@/lib/supabase/queries";

export const metadata = buildMetadata({
  absoluteTitle:
    "NMG Engineering | Best Solar Panel Installer, Supplier & Electrical Contractor in Nepal",
  description:
    "NMG Engineering Solution Pvt. Ltd. — Trusted solar panel supplier, hybrid & on-grid solar system installer, solar water pumping, backup power, energy audit & electrical maintenance across Lalbandi-07, Sarlahi and all 77 districts of Nepal.",
  path: "/",
});

interface HomePageProps {
  searchParams?: Promise<{ __verify_sim?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const isProduction = isStrictProductionGate();
  const resolvedParams = searchParams ? await searchParams : undefined;
  const simulateVerified =
    !isProduction && resolvedParams?.__verify_sim === "true";

  const [{ settings, services }, dbProjects, dbTestimonials] = await Promise.all([
    getPublicHomeData(),
    getVerifiedHomeProjects(),
    getApprovedHomeTestimonials(),
  ]);

  const effectiveSettings = simulateVerified
    ? {
        ...settings,
        companyStats: {
          ...settings.companyStats,
          all_verified: true,
        },
      }
    : settings;

  const effectiveProjects =
    dbProjects.length > 0 ? dbProjects : CONFIRMED_PROJECTS.slice(0, 6);

  return (
    <>
      <JsonLd data={buildFaqSchema(DEFAULT_FAQS)} />
      <Hero
        companyName={effectiveSettings.companyName}
        servicesCount={services.length > 0 ? services.length : 8}
        companyStats={effectiveSettings.companyStats}
        isProduction={isProduction}
      />
      <SectionDivider variant="dark" />
      <ServiceHighlights services={services} />
      <AboutSection settings={effectiveSettings} isProduction={isProduction} />
      <CoreServices services={services} />
      <SolarCalculator />
      <WhyChoose />
      <SectionDivider variant="dark" />
      <FeaturedProjects projects={effectiveProjects} />
      <WorkingProcess />
      <AmcSpotlight />
      <ProductsSection />
      <TestimonialsSection
        testimonials={dbTestimonials}
        allVerified={effectiveSettings.companyStats.all_verified}
        isProduction={isProduction}
      />
      <FaqsSection />
      <ContactCta settings={effectiveSettings} />
    </>
  );
}
