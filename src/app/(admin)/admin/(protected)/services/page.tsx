import { ServicesManager } from "@/components/admin/services-manager";
import { buildMetadata } from "@/lib/seo/metadata";
import { getAdminServices } from "@/lib/supabase/admin-queries";

export const metadata = buildMetadata({
  title: "Services Management",
  path: "/admin/services",
  noIndex: true,
});

export default async function AdminServicesPage() {
  const services = await getAdminServices();

  return (
    <div className="max-w-5xl space-y-6">
      <div>
        <h1 className="type-h2 text-foreground">Services Management</h1>
        <p className="text-sm text-muted-foreground">
          Edit the 6 seeded services, technical specifications, and active visibility.
        </p>
      </div>

      <ServicesManager initialServices={services} />
    </div>
  );
}
