import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HoverImage } from "@/components/ui/hover-image";
import { SafeImage } from "@/components/ui/safe-image";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { getActiveProducts } from "@/lib/supabase/queries";

export const metadata = buildMetadata({
  title: "Products",
  description: `Solar panels and electrical equipment catalog by ${SITE_CONFIG.legalName}.`,
  path: "/products",
});

export default async function ProductsPage() {
  const products = await getActiveProducts();

  return (
    <section className="mx-auto max-w-7xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
        ])}
      />
      <div className="space-y-3">
        <Badge variant="secondary">{SITE_CONFIG.shortName}</Badge>
        <h1 className="type-h1 text-foreground">Products</h1>
      </div>

      {products.length === 0 ? (
        <Card className="border-dashed bg-card">
          <CardHeader>
            <CardTitle className="type-h3">No products published yet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="type-body text-muted-foreground">
              Active solar modules, inverters, pumps, and electrical equipment will
              appear here once published from the admin console.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline" size="lg">
                <Link href="/services">Explore Services</Link>
              </Button>
              <Button asChild variant="default" size="lg">
                <Link href="/request-quotation">
                  Request Product Quote
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Card key={product.id} className="overflow-hidden bg-card">
              {product.image_url && (
                <HoverImage className="aspect-[4/3] w-full border-b border-border bg-muted">
                  <SafeImage
                    src={product.image_url}
                    alt={`${product.name} — ${SITE_CONFIG.shortName}`}
                    width={800}
                    height={600}
                    className="size-full object-cover"
                  />
                </HoverImage>
              )}
              <CardHeader>
                <CardTitle className="type-h5">
                  <Link
                    href={`/products/${product.slug}`}
                    className="inline-flex min-h-11 items-center hover:text-primary md:min-h-0"
                  >
                    {product.name}
                  </Link>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                {product.summary || product.category || "Specifications pending."}
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
