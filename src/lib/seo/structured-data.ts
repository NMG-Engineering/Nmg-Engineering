import { SITE_CONFIG } from "./site";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildOrganizationSchema() {
  const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.shortName,
    url: baseUrl,
    logo: `${baseUrl}/images/logo/nmg-logo.png`,
    email: SITE_CONFIG.email,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: SITE_CONFIG.phone,
        contactType: "customer service",
        areaServed: "NP",
        availableLanguage: ["en", "ne"],
      },
    ],
  };
}

export function buildLocalBusinessSchema() {
  const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "Electrician"],
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.shortName,
    url: baseUrl,
    image: `${baseUrl}/opengraph-image.png`,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lalbandi-07",
      addressLocality: "Lalbandi-07, Sarlahi",
      addressRegion: "Sarlahi, Madhesh Province",
      addressCountry: "NP",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.geo.latitude,
      longitude: SITE_CONFIG.geo.longitude,
    },
    areaServed: {
      "@type": "Place",
      name: "Lalbandi-07, Sarlahi and all 77 districts, Nepal",
    },
  };
}

export function buildServiceSchema(service: {
  title: string;
  description: string;
  slug: string;
}) {
  const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    serviceType: service.title,
    description: service.description,
    url: `${baseUrl}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
      url: baseUrl,
    },
    areaServed: {
      "@type": "Place",
      name: SITE_CONFIG.location,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function buildArticleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishedAt?: string | null;
  updatedAt?: string | null;
}) {
  const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/$/, "");
  const url = `${baseUrl}/insights/${article.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    mainEntityOfPage: url,
    author: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.legalName,
    },
    ...(article.publishedAt ? { datePublished: article.publishedAt } : {}),
    ...(article.updatedAt ? { dateModified: article.updatedAt } : {}),
  };
}
