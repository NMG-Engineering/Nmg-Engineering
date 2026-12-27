"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useReducedMotionSafe } from "@/hooks/use-reduced-motion-safe";
import { cn } from "@/lib/utils";
import { NmgLogo } from "./nmg-logo";

export const PUBLIC_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/products", label: "Products" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
] as const;

interface SiteHeaderProps {
  shortName?: string;
}

export function SiteHeader({ shortName = "NMG Engineering" }: SiteHeaderProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotionSafe();
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const innerContent = (
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:h-18 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="inline-flex min-h-11 items-center rounded-md focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring lg:min-h-0"
      >
        <NmgLogo variant={!scrolled ? "plate" : "default"} height={36} priority />
        <span className="sr-only"> — Home</span>
      </Link>

      <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
        {PUBLIC_NAV_LINKS.map((item) => {
          const isActive =
            item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring",
                isActive
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="flex items-center gap-2">
        <Button asChild size="default" className="hidden sm:inline-flex">
          <Link href="/request-quotation">Request a Quotation</Link>
        </Button>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger asChild>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="size-11 lg:hidden"
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-nav-sheet"
            >
              <Menu className="size-5" aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent
            id="mobile-nav-sheet"
            side="right"
            className="w-[min(85vw,22rem)] bg-background p-0"
          >
            <SheetHeader className="border-b border-border px-5 py-4 text-left">
              <SheetTitle className="text-left">
                <NmgLogo variant="default" height={34} />
              </SheetTitle>
              <SheetDescription className="sr-only">
                Site navigation menu for {shortName}
              </SheetDescription>
            </SheetHeader>

            <nav aria-label="Mobile navigation" className="flex flex-col gap-1 p-4">
              {PUBLIC_NAV_LINKS.map((item, idx) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                const linkEl = (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex min-h-11 items-center rounded-md px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring",
                      isActive
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted/70 hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </Link>
                );

                if (shouldReduceMotion) {
                  return linkEl;
                }

                return (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.16, delay: idx * 0.025 }}
                  >
                    {linkEl}
                  </motion.div>
                );
              })}

              <div className="mt-4 border-t border-border pt-4">
                <Button asChild size="lg" className="w-full">
                  <Link href="/request-quotation" onClick={() => setOpen(false)}>
                    Request a Quotation
                  </Link>
                </Button>
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </div>
  );

  const headerClass = cn(
    "sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md transition-colors duration-200",
    scrolled && "border-border/90",
  );

  if (shouldReduceMotion) {
    return (
      <header
        data-scrolled={scrolled ? "true" : "false"}
        data-reduced-motion="true"
        className={headerClass}
      >
        {innerContent}
      </header>
    );
  }

  return (
    <motion.header
      data-scrolled={scrolled ? "true" : "false"}
      data-reduced-motion="false"
      initial={false}
      animate={{
        boxShadow: scrolled
          ? "0 4px 20px -8px rgba(11, 23, 38, 0.12)"
          : "0 0 0 0 rgba(11, 23, 38, 0)",
      }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={headerClass}
    >
      {innerContent}
    </motion.header>
  );
}
