import { EnquiriesTable } from "@/components/admin/enquiries-table";
import { buildMetadata } from "@/lib/seo/metadata";
import { getAdminEnquiries } from "@/lib/supabase/admin-queries";

export const metadata = buildMetadata({
  title: "Enquiries",
  path: "/admin/enquiries",
  noIndex: true,
});

export default async function AdminEnquiriesPage() {
  const rows = await getAdminEnquiries();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="type-h2 text-foreground">Enquiries</h1>
        <p className="text-sm text-muted-foreground">
          Review incoming quotation requests and update follow-up status.
        </p>
      </div>

      <EnquiriesTable initialRows={rows} />
    </div>
  );
}
