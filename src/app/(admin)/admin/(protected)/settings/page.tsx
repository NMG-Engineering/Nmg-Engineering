import { SettingsForm } from "@/components/admin/settings-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";
import { getAdminSiteSettings } from "@/lib/supabase/admin-queries";

export const metadata = buildMetadata({
  title: "Site Settings",
  path: "/admin/settings",
  noIndex: true,
});

export default async function AdminSettingsPage() {
  const initialValues = await getAdminSiteSettings();

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="type-h2 text-foreground">Site Settings</h1>
        <p className="text-sm text-muted-foreground">
          Update authoritative company contact information and social links.
        </p>
      </div>

      <Card className="bg-card">
        <CardHeader>
          <CardTitle className="type-h4">Company &amp; Contact Settings</CardTitle>
        </CardHeader>
        <CardContent>
          <SettingsForm initialValues={initialValues} />
        </CardContent>
      </Card>
    </div>
  );
}
