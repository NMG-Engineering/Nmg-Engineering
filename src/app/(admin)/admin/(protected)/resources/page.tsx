import { ResourcesManager } from "@/components/admin/resources-manager";
import { buildMetadata } from "@/lib/seo/metadata";
import { getAdminResources } from "@/lib/supabase/admin-queries";

export const metadata = buildMetadata({
  title: "Resources & Downloads",
  path: "/admin/resources",
  noIndex: true,
});

export default async function AdminResourcesPage() {
  const resources = await getAdminResources();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="type-h2 text-foreground">Resources &amp; Downloads</h1>
        <p className="text-sm text-muted-foreground">
          Upload downloadable Company Profiles, AMC Brochures, and Safety Certificates.
        </p>
      </div>

      <ResourcesManager initialResources={resources} />
    </div>
  );
}
