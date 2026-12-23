import type { Metadata } from "next";
import { Space_Grotesk, Unbounded } from "next/font/google";
import "./globals.css";
import { config } from "@/data/config";

import Script from "next/script";
import SiteFrame from "@/components/site-frame";
import { Providers } from "@/components/providers";
import { GoogleAnalytics } from "@next/third-parties/google";
import { getUmamiConfig } from "@/lib/umami";

const umami = getUmamiConfig();

/* Body/base font — Space Grotesk, bound to --font-sans (applied as `font-sans`
 * on <html>). Everything that isn't a heading inherits this. */
const spaceGroteskSans = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

/* Heading font — Unbounded, bound to --font-display and applied to h1–h6. */
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  ...(config.site ? { metadataBase: new URL(config.site) } : {}),
  title: config.title,
  description: config.description.long,
  keywords: config.keywords,
  authors: [{ name: config.author }],
  openGraph: {
    title: config.title,
    description: config.description.long,
    ...(config.site ? { url: config.site } : {}),
    ...(config.site ? {
      images: [
        {
          url: config.ogImg,
          width: 1200,
          height: 630,
          alt: "Aniket Singh's Java backend developer portfolio",
        },
      ],
    } : {}),
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: config.title,
    description: config.description.long,
    ...(config.site ? { images: [config.ogImg] } : {}),
  },
  robots: {
    index: Boolean(config.site),
    follow: true,
  },
};

// sameAs = profiles linked in hero/footer
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: config.author,
  ...(config.site ? { url: config.site } : {}),
  description: config.description.long,
  sameAs: Object.values(config.social),
  jobTitle: "Java Backend Developer",
  email: config.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  affiliation: {
    "@type": "EducationalOrganization",
    name: "Nitte Meenakshi Institute of Technology",
  },
  knowsAbout: ["Java", "Spring Boot", "REST APIs", "Distributed systems", "AI-powered applications"],
};

const serializedPersonJsonLd = JSON.stringify(personJsonLd).replace(/</g, "\\u003c");

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={[
        spaceGroteskSans.variable,
        unbounded.variable,
        "font-sans",
      ].join(" ")}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializedPersonJsonLd }}
        />
        {umami && (
          <Script
            defer
            src={umami.scriptUrl}
            data-website-id={umami.siteId}
          />
        )}
      </head>
      <body>
        <Providers>
          <SiteFrame>{children}</SiteFrame>
        </Providers>
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
