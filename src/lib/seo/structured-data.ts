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
    "@id": `${baseUrl}/#organization`,
    name: SITE_CONFIG.legalName,
    legalName: SITE_CONFIG.legalName,
    alternateName: [SITE_CONFIG.shortName, "NMG Solar Nepal"],
    url: baseUrl,
    logo: `${baseUrl}/images/logo/nmg-logo.png`,
    email: SITE_CONFIG.email,
    foundingDate: "2023",
    description: `${SITE_CONFIG.legalName} is a Nepal-based solar energy and electrical engineering contractor headquartered in ${SITE_CONFIG.location}, delivering solar panel supply, hybrid and on-grid installation, solar water pumping, backup power systems, energy audits, and Annual Maintenance Contracts (AMC) nationwide.`,
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lalbandi-07",
      addressLocality: "Lalbandi-07, Sarlahi",
      addressRegion: "Sarlahi, Madhesh Province",
      addressCountry: "NP",
    },
    areaServed: {
      "@type": "Country",
      name: "Nepal",
    },
    knowsAbout: [...SITE_CONFIG.services],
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
    "@id": `${baseUrl}/#localbusiness`,
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.shortName,
    description: `Trusted solar panel supplier, solar system installer, backup power specialist, and licensed electrical contractor headquartered in ${SITE_CONFIG.location} serving commercial, institutional, agricultural, and residential projects across all 77 districts of Nepal.`,
    url: baseUrl,
    image: `${baseUrl}/opengraph-image.png`,
    telephone: SITE_CONFIG.phone,
    email: SITE_CONFIG.email,
    currenciesAccepted: "NPR",
    parentOrganization: {
      "@id": `${baseUrl}/#organization`,
    },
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
    areaServed: [
      {
        "@type": "Place",
        name: "Lalbandi-07, Sarlahi and all 77 districts, Nepal",
      },
      {
        "@type": "AdministrativeArea",
        name: "Madhesh Province, Nepal",
      },
      {
        "@type": "City",
        name: "Kathmandu, Nepal",
      },
      {
        "@type": "Country",
        name: "Nepal",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Solar & Electrical Engineering Services",
      itemListElement: SITE_CONFIG.services.map((serviceName) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: serviceName,
        },
      })),
    },
  };
}

export function buildWebSiteSchema() {
  const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${baseUrl}/#website`,
    url: baseUrl,
    name: SITE_CONFIG.shortName,
    alternateName: [SITE_CONFIG.legalName, "NMG Solar Nepal"],
    inLanguage: ["en-NP", "en", "ne"],
    publisher: {
      "@id": `${baseUrl}/#organization`,
    },
  };
}

export function buildFaqSchema(
  faqs: ReadonlyArray<{ question: string; answer: string }>,
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildProjectItemListSchema(
  projects: ReadonlyArray<{ slug: string; title: string }>,
) {
  const baseUrl = SITE_CONFIG.canonicalUrl.replace(/\/$/, "");
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Verified Solar & Electrical Projects — ${SITE_CONFIG.legalName}`,
    numberOfItems: projects.length,
    itemListElement: projects.map((project, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: project.title,
      url: `${baseUrl}/projects/${project.slug}`,
    })),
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
