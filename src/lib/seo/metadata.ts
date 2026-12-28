import type { Metadata } from "next";
import { SITE_CONFIG } from "./site";

interface BuildMetadataOptions {
  title?: string;
  absoluteTitle?: string;
  description?: string;
  path?: string;
  noIndex?: boolean;
  imageUrl?: string;
  keywords?: string[];
}

export function buildMetadata({
  title,
  absoluteTitle,
  description,
  path = "/",
  noIndex = false,
  imageUrl = "/opengraph-image.png",
  keywords,
}: BuildMetadataOptions = {}): Metadata {
  const fullTitle =
    absoluteTitle ??
    (title
      ? `${title} | ${SITE_CONFIG.shortName}`
      : `${SITE_CONFIG.shortName} | ${SITE_CONFIG.legalName}`);

  const metaDescription =
    description ??
    `${SITE_CONFIG.legalName} — Solar panel supply, hybrid & on-grid installation, maintenance, electrical works, solar water pumping, backup power, and energy audit services from ${SITE_CONFIG.location} across all 77 districts of Nepal.`;

  const canonical = new URL(path, SITE_CONFIG.canonicalUrl).toString();
  const ogImage = imageUrl.startsWith("http")
    ? imageUrl
    : new URL(imageUrl, SITE_CONFIG.canonicalUrl).toString();

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title ?? fullTitle,
    description: metaDescription,
    keywords: keywords
      ? Array.from(new Set([...keywords, ...SITE_CONFIG.keywords]))
      : [...SITE_CONFIG.keywords],
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      siteName: SITE_CONFIG.shortName,
      title: fullTitle,
      description: metaDescription,
      url: canonical,
      locale: "en_NP",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.legalName} — ${SITE_CONFIG.location}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: metaDescription,
      images: [ogImage],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: false,
          },
        }
      : {}),
  };
}
