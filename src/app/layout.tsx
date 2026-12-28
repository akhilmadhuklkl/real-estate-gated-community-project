import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";

import { ConciergeChat } from "@/components/assistant/concierge-chat";
import { SiteFooter } from "@/components/shared/site-footer";
import { SiteHeader } from "@/components/shared/site-header";
import { publicEnvironment } from "@/lib/env";
import {
  getProjectStructuredData,
  serializeStructuredData,
  SITE_DESCRIPTION,
  SOCIAL_IMAGE,
} from "@/lib/seo";

import "./globals.css";
import "../components/assistant/concierge-chat.css";

const manrope = localFont({
  src: "../../public/fonts/manrope-latin.woff2",
  display: "swap",
  weight: "400 800",
});

const cormorantGaramond = localFont({
  src: [
    {
      path: "../../public/fonts/cormorant-garamond-latin.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "../../public/fonts/cormorant-garamond-latin-italic.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--font-cormorant-garamond",
});

export const metadata: Metadata = {
  metadataBase: new URL(publicEnvironment.NEXT_PUBLIC_SITE_URL),
  title: {
    default: "Meadowlyn Grove",
    template: "%s | Meadowlyn Grove",
  },
  description: SITE_DESCRIPTION,
  applicationName: "Meadowlyn Grove",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Meadowlyn Grove",
    title: "Meadowlyn Grove",
    description: SITE_DESCRIPTION,
    url: "/",
    images: [{ url: SOCIAL_IMAGE, alt: "Meadowlyn Grove villa community" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Meadowlyn Grove",
    description: SITE_DESCRIPTION,
    images: [SOCIAL_IMAGE],
  },
  robots: publicEnvironment.NEXT_PUBLIC_SITE_INDEXABLE
    ? { index: true, follow: true }
    : { index: false, follow: false, noarchive: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${manrope.className} ${cormorantGaramond.variable}`}
        suppressHydrationWarning
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeStructuredData(getProjectStructuredData()),
          }}
        />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        <div id="main-content" tabIndex={-1}>
          {children}
        </div>
        <SiteFooter />
        <ConciergeChat />
      </body>
    </html>
  );
}
