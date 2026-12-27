import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NmgLogo } from "@/components/layout/nmg-logo";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function NotFoundPage() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-muted px-4 py-16">
      <Card className="w-full max-w-lg bg-card">
        <CardHeader className="space-y-3">
          <NmgLogo />
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
            404 — Page Not Found
          </p>
          <CardTitle className="type-h2">
            We couldn&apos;t find that page
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="type-body text-muted-foreground">
            The page or service route you requested may have moved or does not exist.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild variant="default" size="lg">
              <Link href="/">
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back to Home
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/services">
                Explore Services
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
