import Link from "next/link";
import {
  FileText,
  FolderKanban,
  Inbox,
  LayoutDashboard,
  LogOut,
  Settings,
  Wrench,
} from "lucide-react";
import { logoutAdminAction } from "@/app/(admin)/admin/actions";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/lib/seo/site";
import { NmgLogo } from "./nmg-logo";

const ADMIN_NAV = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/services", label: "Services", icon: Wrench },
  { href: "/admin/resources", label: "Resources", icon: FileText },
  { href: "/admin/settings", label: "Site Settings", icon: Settings },
] as const;

interface AdminSidebarProps {
  userEmail?: string;
}

export function AdminSidebar({ userEmail }: AdminSidebarProps) {
  return (
    <aside className="flex w-full flex-col justify-between border-b border-border bg-dark-navy p-5 text-dark-navy-foreground md:w-64 md:border-r md:border-b-0">
      <div>
        <div className="mb-6 space-y-2 border-b border-white/15 pb-5">
          <NmgLogo variant="plate" height={36} />
          <p className="text-xs text-dark-navy-muted">
            {SITE_CONFIG.shortName} Admin Console
          </p>
          {userEmail && (
            <p className="truncate font-mono text-xs text-solar-gold">{userEmail}</p>
          )}
        </div>

        <nav aria-label="Admin navigation" className="flex flex-col gap-1 text-sm">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-2.5 rounded-md px-3 py-2 text-dark-navy-muted transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Icon className="size-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
          <Link
            href="/"
            className="mt-2 rounded-md border border-white/15 px-3 py-2 text-xs text-dark-navy-muted transition-colors hover:bg-white/10 hover:text-white"
          >
            View Public Site
          </Link>
        </nav>
      </div>

      <form action={logoutAdminAction} className="mt-6 border-t border-white/15 pt-4">
        <Button
          type="submit"
          variant="outline"
          size="sm"
          className="w-full justify-start border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
        >
          <LogOut className="size-4" aria-hidden="true" />
          Sign Out
        </Button>
      </form>
    </aside>
  );
}
