import Link from "next/link";
import { EnquiryStatusBadge } from "@/components/admin/status-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { buildMetadata } from "@/lib/seo/metadata";
import { getAdminDashboardSummary } from "@/lib/supabase/admin-queries";

export const metadata = buildMetadata({
  title: "Admin Dashboard",
  path: "/admin/dashboard",
  noIndex: true,
});

export default async function AdminDashboardPage() {
  const { counts, recentEnquiries } = await getAdminDashboardSummary();

  const summaryCards = [
    { label: "Total Enquiries", value: counts.totalEnquiries },
    { label: "Unread Enquiries", value: counts.unreadEnquiries },
    { label: "Active Projects", value: counts.activeProjects },
    { label: "Active Services", value: counts.activeServices },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="type-h2 text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Live overview of enquiries, active projects, and services.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {summaryCards.map((card) => (
          <Card key={card.label} className="bg-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {card.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-heading text-3xl font-bold text-foreground">
                {card.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="type-h4">Recent Enquiries</CardTitle>
          <Link
            href="/admin/enquiries"
            className="text-sm font-medium text-primary hover:underline"
          >
            View all
          </Link>
        </CardHeader>
        <CardContent>
          {recentEnquiries.length === 0 ? (
            <p className="text-sm text-muted-foreground">No enquiries submitted yet.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentEnquiries.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell className="text-muted-foreground">
                      {new Date(row.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="font-medium">{row.full_name}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {row.service_interest || "General"}
                    </TableCell>
                    <TableCell>
                      <EnquiryStatusBadge status={row.status} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
