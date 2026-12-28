import { Suspense } from "react";
import { ServiceCard } from "@/components/sections/service-card";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ServiceCardsSkeleton } from "@/components/ui/section-skeletons";
import { StaggerContainer, StaggerItem } from "@/components/ui/stagger-container";
import { buildMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { getActiveServices } from "@/lib/supabase/queries";

export const metadata = buildMetadata({
  title: "Services",
  description:
    "Solar panel supply & delivery, hybrid & on-grid solar installation, solar maintenance & AMC, electrical works, solar water pumping, backup power systems, and energy audit services by NMG Engineering Solution Pvt. Ltd.",
  path: "/services",
});

async function ServicesListGrid() {
  const services = await getActiveServices();

  if (services.length === 0) {
    return (
      <Card className="mt-10 border-dashed">
        <CardHeader>
          <CardTitle className="type-h5">No active services published yet</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          Run <code className="font-mono">0002_seed_services.sql</code> in Supabase to
          populate active service offerings.
        </CardContent>
      </Card>
    );
  }

  return (
    <StaggerContainer className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <StaggerItem key={service.slug}>
          <ServiceCard
            slug={service.slug}
            title={service.title}
            description={service.short_description}
            iconName={service.icon_name}
          />
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}

export default function ServicesPage() {
  return (
    <section className="mx-auto max-w-7xl overflow-x-clip px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
      <div className="max-w-3xl space-y-3">
        <Badge variant="secondary">Confirmed Launch Services</Badge>
        <h1 className="type-h1 text-foreground">Solar &amp; Electrical Services</h1>
        <p className="type-body text-muted-foreground">
          Explore our eight core engineering, supply, backup power, and energy audit
          services across Lalbandi-07, Sarlahi, and all 77 districts of Nepal.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="mt-10">
            <ServiceCardsSkeleton count={6} />
          </div>
        }
      >
        <ServicesListGrid />
      </Suspense>
    </section>
  );
}
