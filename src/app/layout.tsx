import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Analytics } from "@/components/analytics/Analytics";
import { CookieConsent } from "@/components/legal/CookieConsent";
import { GOOGLE_CONSENT_DEFAULT_SCRIPT } from "@/lib/analytics";
import {
  DEFAULT_OG_IMAGE,
  isIndexable,
  isProductionDeployment,
  SITE_URL,
} from "@/lib/seo";
import { JsonLd, localBusinessJsonLd, websiteJsonLd } from "@/lib/json-ld";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Webdesign für Handwerk & Unternehmen im Rhein-Main-Gebiet | 319Webdesign",
    template: "%s · 319Webdesign",
  },
  description:
    "Websites für Handwerk und regionale Unternehmen im Rhein-Main-Gebiet. Persönliche Betreuung aus Trebur.",
  robots: isIndexable()
    ? { index: true, follow: true }
    : { index: false, follow: false },
  icons: {
    icon: "/319-favicon.png",
    shortcut: "/319-favicon.png",
    apple: "/319-favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "319Webdesign",
    url: SITE_URL,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Webdesign für Handwerk & Unternehmen im Rhein-Main-Gebiet | 319Webdesign",
    description:
      "Websites für Handwerk und regionale Unternehmen im Rhein-Main-Gebiet. Persönliche Betreuung aus Trebur.",
    images: [DEFAULT_OG_IMAGE.url],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const analyticsEnabled =
    isProductionDeployment() || process.env.NEXT_PUBLIC_GA_DEBUG === "true";

  return (
    <html lang="de" className={`${geist.variable} h-full antialiased`}>
      <head>
        <script
          id="google-consent-default"
          dangerouslySetInnerHTML={{ __html: GOOGLE_CONSENT_DEFAULT_SCRIPT }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-bg font-sans text-ink">
        <a href="#inhalt" className="skip-link">
          Zum Inhalt springen
        </a>
        <JsonLd data={websiteJsonLd()} />
        <JsonLd data={localBusinessJsonLd()} />
        <div className="flex min-h-full flex-1 flex-col">
          {children}
        </div>
        <CookieConsent />
        <Analytics enabled={analyticsEnabled} />
      </body>
    </html>
  );
}
