import Link from "next/link";
import { ArrowUpRight, Cpu, Droplets, ShieldCheck, Sun } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HoverImage } from "@/components/ui/hover-image";
import { RevealOnScroll } from "@/components/ui/reveal-on-scroll";
import { SafeImage } from "@/components/ui/safe-image";

export interface ProductPreviewItem {
  id: string;
  slug: string;
  name: string;
  category?: string | null;
  summary?: string | null;
  image_url?: string | null;
}

interface ProductsSectionProps {
  products?: ProductPreviewItem[];
}

const DEFAULT_PRODUCTS: Array<
  ProductPreviewItem & { specChip: string; icon: typeof Sun }
> = [
  {
    id: "prod-mono-perc",
    slug: "solar-panel-supply",
    name: "Tier-1 Monocrystalline PV Modules",
    category: "Solar Generation",
    specChip: "High-Efficiency Cells",
    summary:
      "Weather-resistant monocrystalline and bifacial photovoltaic panels supplied for commercial and residential grids across Nepal.",
    image_url: "/images/marketing/hero-solar-farm.webp",
    icon: Sun,
  },
  {
    id: "prod-hybrid-inverter",
    slug: "solar-system-installation",
    name: "Hybrid & Grid-Tie Inverters",
    category: "Power Conversion",
    specChip: "MPPT + Lithium Ready",
    summary:
      "Multi-MPPT solar inverters engineered for grid net-metering synchronization and 24/7 lithium battery backup.",
    image_url: "/images/marketing/control-dashboard.webp",
    icon: Cpu,
  },
  {
    id: "prod-pump-vfd",
    slug: "solar-water-pumping",
    name: "Solar Submersible Pump & VFD Packages",
    category: "Agricultural Pumping",
    specChip: "1HP – 10HP Solutions",
    summary:
      "Integrated solar pumping arrays, DC/AC brushless pumps, and dry-run controller automation for farmland irrigation.",
    image_url: "/images/marketing/water-pumping.webp",
    icon: Droplets,
  },
  {
    id: "prod-protection-gear",
    slug: "electrical-installation",
    name: "DC/AC Distribution & SPD Assemblies",
    category: "Electrical Safety",
    specChip: "IEC Protection Standard",
    summary:
      "Pre-wired combiner boxes, MCB/MCCB panels, surge arresters, and earthing kits inspected before deployment.",
    image_url: "/images/marketing/electrical-works.webp",
    icon: ShieldCheck,
  },
];

export function ProductsSection({ products = [] }: ProductsSectionProps) {
  const hasDbProducts = products.length > 0;

  return (
    <section
      aria-labelledby="products-heading"
      className="overflow-x-clip border-b border-border bg-background py-16 sm:py-20 bg-topo-pattern"
    >
      <RevealOnScroll className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-2">
            <p className="type-caption font-mono uppercase tracking-wider text-primary-hover">
              Products &amp; Equipment
            </p>
            <h2 id="products-heading" className="type-h2 font-bold text-navy">
              Tier-1 Solar &amp; Electrical Hardware
            </h2>
          </div>
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary-hover underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0"
          >
            <span>Browse equipment catalog</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {hasDbProducts ? (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Card
                key={product.id}
                className="overflow-hidden transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                {product.image_url && (
                  <HoverImage className="aspect-[4/3] w-full border-b border-border bg-muted">
                    <SafeImage
                      src={product.image_url}
                      alt={product.name}
                      width={800}
                      height={600}
                      loading="lazy"
                      sizes="(max-width: 767px) 100vw, 33vw"
                      className="size-full object-cover"
                    />
                  </HoverImage>
                )}
                <CardHeader className="space-y-2">
                  {product.category && (
                    <Badge variant="secondary" className="w-fit">
                      {product.category}
                    </Badge>
                  )}
                  <CardTitle className="type-h5 font-bold text-navy">
                    <Link
                      href={`/products/${product.slug}`}
                      className="hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {product.name}
                    </Link>
                  </CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-muted-foreground">
                  {product.summary || product.category || "Engineered hardware specification."}
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEFAULT_PRODUCTS.map((item) => {
              const Icon = item.icon;
              return (
                <Card
                  key={item.id}
                  className="flex flex-col justify-between overflow-hidden border-border bg-card shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div>
                    <HoverImage className="aspect-[16/10] w-full border-b border-border bg-navy">
                      <SafeImage
                        src={item.image_url || "/images/marketing/hero-solar-farm.webp"}
                        alt={`${item.name} — NMG Engineering supply program`}
                        width={800}
                        height={500}
                        loading="lazy"
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 25vw"
                        className="size-full object-cover"
                      />
                    </HoverImage>
                    <CardHeader className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex size-9 items-center justify-center rounded-full bg-primary/10 text-primary">
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <Badge variant="outline">{item.specChip}</Badge>
                      </div>
                      <CardTitle className="type-h5 font-bold text-navy">
                        {item.name}
                      </CardTitle>
                    </CardHeader>
                  </div>
                  <CardContent className="flex flex-col justify-between gap-4">
                    <p className="text-sm text-muted-foreground">{item.summary}</p>
                    <Link
                      href={`/services/${item.slug}`}
                      className="inline-flex min-h-11 items-center gap-1 text-sm font-medium text-primary-hover hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:min-h-0"
                    >
                      <span>View supply details</span>
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </RevealOnScroll>
    </section>
  );
}
