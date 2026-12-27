import { AdminLoginForm } from "@/components/forms/admin-login-form";
import { NmgLogo } from "@/components/layout/nmg-logo";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";

export const metadata = buildMetadata({
  title: "Admin Login",
  path: "/admin/login",
  noIndex: true,
});

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-muted px-4 py-12">
      <Card className="w-full max-w-md bg-card">
        <CardHeader className="space-y-3">
          <NmgLogo />
          <h1 className="type-h3 text-card-foreground">Admin Sign In</h1>
          <CardDescription>
            Sign in with your {SITE_CONFIG.shortName} administrator credentials.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminLoginForm />
        </CardContent>
      </Card>
    </main>
  );
}
