import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HoverImage } from "@/components/ui/hover-image";
import { SafeImage } from "@/components/ui/safe-image";
import { buildMetadata } from "@/lib/seo/metadata";
import { SITE_CONFIG } from "@/lib/seo/site";
import { buildBreadcrumbSchema } from "@/lib/seo/structured-data";
import { getProductBySlug } from "@/lib/supabase/queries";

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  return buildMetadata({
    absoluteTitle: product ? `${product.name} | NMG Products` : "Products | NMG Products",
    description:
      product?.summary ??
      `Product catalog skeleton for ${SITE_CONFIG.legalName} in ${SITE_CONFIG.location}.`,
    path: `/products/${slug}`,
    imageUrl: product?.image_url ?? undefined,
  });
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <JsonLd
          data={buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Products", path: "/products" },
            { name: slug, path: `/products/${slug}` },
          ])}
        />
        <Card className="border-dashed bg-card">
          <CardHeader>
            <Badge variant="outline" className="w-fit">
              Products Skeleton
            </Badge>
            <CardTitle className="type-h2 pt-2">No products published yet</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="type-body text-muted-foreground">
              No active product record matched <code className="font-mono">{slug}</code>{" "}
              in Supabase. Approved equipment specifications will appear here once
              published.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild variant="outline">
                <Link href="/products">
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back to Products
                </Link>
              </Button>
              <Button asChild variant="default">
                <Link href="/request-quotation">
                  Request a Quotation
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <article className="mx-auto max-w-5xl space-y-8 px-4 py-14 sm:px-6 lg:px-8">
      <JsonLd
        data={buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Products", path: "/products" },
          { name: product.name, path: `/products/${product.slug}` },
        ])}
      />
      <div className="space-y-3">
        {product.category && <Badge variant="secondary">{product.category}</Badge>}
        <h1 className="type-h1 text-foreground">{product.name}</h1>
        {product.brand && (
          <p className="text-sm text-muted-foreground">Brand: {product.brand}</p>
        )}
      </div>

      {product.image_url && (
        <HoverImage className="relative aspect-[4/3] max-w-xl rounded-xl border border-border bg-muted">
          <SafeImage
            src={product.image_url}
            alt={`${product.name} — ${SITE_CONFIG.shortName}`}
            width={900}
            height={675}
            className="size-full object-cover"
          />
        </HoverImage>
      )}

      {product.summary && (
        <p className="type-body text-muted-foreground">{product.summary}</p>
      )}

      <div className="flex flex-wrap gap-3 border-t border-border pt-6">
        <Button asChild variant="outline">
          <Link href="/services">Explore Installation Services</Link>
        </Button>
        <Button asChild variant="default">
          <Link href="/request-quotation">Request Product Quote</Link>
        </Button>
      </div>
    </article>
  );
}
