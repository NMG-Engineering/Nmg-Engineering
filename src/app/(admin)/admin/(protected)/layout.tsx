import { redirect } from "next/navigation";
import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { getAuthenticatedUser } from "@/lib/supabase/auth";
import { verifyAdminAccess } from "@/lib/supabase/admin-queries";

export const dynamic = "force-dynamic";

export default async function AdminProtectedLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    redirect("/admin/login");
  }

  const { user } = await getAuthenticatedUser();
  if (!user) {
    redirect("/admin/login");
  }

  if (process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const access = await verifyAdminAccess();
    if (!access.authorized) {
      redirect("/admin/login");
    }
  }

  return (
    <div className="flex min-h-dvh flex-col bg-muted/40 md:flex-row">
      <AdminSidebar userEmail={user.email ?? undefined} />
      <main className="flex-1 p-6 md:p-8">{children}</main>
    </div>
  );
}
