import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Analytics } from "@/components/analytics/analytics";
import { CookieConsent } from "@/components/layout/cookie-consent";
import { MotionProvider } from "@/components/layout/motion-provider";
import { Toaster } from "@/components/ui/sonner";
import { SITE_CONFIG } from "@/lib/seo/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const defaultDescription = `${SITE_CONFIG.legalName} — Solar panel supply, installation, maintenance, electrical works, and solar water pumping in ${SITE_CONFIG.location}.`;
const defaultOgImage = new URL("/opengraph-image.png", SITE_CONFIG.canonicalUrl).toString();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.canonicalUrl),
  title: {
    default: `${SITE_CONFIG.shortName} | ${SITE_CONFIG.legalName}`,
    template: `%s | ${SITE_CONFIG.shortName}`,
  },
  description: defaultDescription,
  keywords: [...SITE_CONFIG.keywords],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  manifest: "/manifest.webmanifest",
  alternates: {
    canonical: SITE_CONFIG.canonicalUrl,
  },
  openGraph: {
    type: "website",
    siteName: SITE_CONFIG.shortName,
    title: `${SITE_CONFIG.shortName} | ${SITE_CONFIG.legalName}`,
    description: defaultDescription,
    url: SITE_CONFIG.canonicalUrl,
    locale: "en_NP",
    images: [
      {
        url: defaultOgImage,
        width: 1200,
        height: 630,
        alt: `${SITE_CONFIG.legalName} — ${SITE_CONFIG.location}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.shortName} | ${SITE_CONFIG.legalName}`,
    description: defaultDescription,
    images: [defaultOgImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full bg-background font-sans text-foreground">
        <MotionProvider>{children}</MotionProvider>
        <Toaster />
        <CookieConsent />
        <Analytics />
      </body>
    </html>
  );
}
