import type { Metadata, Viewport } from "next";
import {
  Caprasimo,
  Outfit,
  Space_Grotesk,
  Silkscreen,
} from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { SITE_CONFIG, absoluteUrl } from "@/config/site";
import { EVENT_CONFIG } from "@/config/event";
import "./globals.css";

const caprasimo = Caprasimo({
  variable: "--font-caprasimo",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const silkscreen = Silkscreen({
  variable: "--font-silkscreen",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.themeColor,
  colorScheme: "light",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: SITE_CONFIG.title,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  applicationName: SITE_CONFIG.name,
  alternates: {
    canonical: absoluteUrl("/"),
  },
  keywords: [...SITE_CONFIG.keywords],
  authors: [{ name: SITE_CONFIG.organizerName }],
  creator: SITE_CONFIG.organizerName,
  publisher: SITE_CONFIG.organizerName,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.shortDescription,
    url: absoluteUrl("/"),
    type: "website",
    siteName: SITE_CONFIG.name,
    locale: SITE_CONFIG.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_CONFIG.title,
    description: SITE_CONFIG.shortDescription,
  },
};

function buildStructuredData() {
  const organizationId = `${SITE_CONFIG.url}/#organization`;
  const websiteId = `${SITE_CONFIG.url}/#website`;
  const eventId = `${SITE_CONFIG.url}/#event`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: absoluteUrl("/"),
        name: SITE_CONFIG.name,
        description: SITE_CONFIG.description,
        publisher: { "@id": organizationId },
        inLanguage: "en-IN",
      },
      {
        "@type": "Organization",
        "@id": organizationId,
        name: `${EVENT_CONFIG.organizer.name}, ${EVENT_CONFIG.organizer.institution}`,
        alternateName: "IIC CMRIT",
        url: absoluteUrl("/"),
        email: EVENT_CONFIG.contact.generalEmail,
        sameAs: [
          EVENT_CONFIG.organizer.instagramUrl,
          EVENT_CONFIG.organizer.linkedinUrl,
          EVENT_CONFIG.organizer.youtubeUrl,
        ],
      },
      {
        "@type": "Event",
        "@id": eventId,
        name: EVENT_CONFIG.name,
        description: SITE_CONFIG.shortDescription,
        startDate: EVENT_CONFIG.dates.startIso ?? undefined,
        endDate: EVENT_CONFIG.dates.endIso ?? undefined,
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        organizer: { "@id": organizationId },
        url: absoluteUrl("/"),
        location: {
          "@type": "Place",
          name: EVENT_CONFIG.venue.name,
          address: {
            "@type": "PostalAddress",
            addressLocality: EVENT_CONFIG.venue.city,
            addressRegion: EVENT_CONFIG.venue.region,
            addressCountry: EVENT_CONFIG.venue.country,
          },
        },
      },
    ],
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildStructuredData();

  return (
    <html
      lang={SITE_CONFIG.language}
      className={`${caprasimo.variable} ${outfit.variable} ${spaceGrotesk.variable} ${silkscreen.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-lime-ivory text-ink selection:bg-deep-purple selection:text-soft-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
