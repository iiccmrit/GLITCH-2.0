import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import { SITE_CONFIG, absoluteUrl } from "@/config/site";
import { EVENT_CONFIG } from "@/config/event";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: SITE_CONFIG.themeColor,
  colorScheme: "dark",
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
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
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

  const organizationNode: Record<string, unknown> = {
    "@type": "Organization",
    "@id": organizationId,
    name: EVENT_CONFIG.organizer.name,
    alternateName: EVENT_CONFIG.organizer.shortName,
    url: absoluteUrl("/"),
  };

  if (EVENT_CONFIG.contact.generalEmail) {
    organizationNode.email = EVENT_CONFIG.contact.generalEmail;
  }

  const eventNode: Record<string, unknown> = {
    "@type": "Event",
    "@id": eventId,
    name: EVENT_CONFIG.name,
    description: SITE_CONFIG.shortDescription,
    organizer: { "@id": organizationId },
    url: EVENT_CONFIG.participation.registrationUrl || absoluteUrl("/"),
  };

  // Emit dates, location, and attendance mode ONLY when officially confirmed.
  if (EVENT_CONFIG.dates.startIso) {
    eventNode.startDate = EVENT_CONFIG.dates.startIso;
    eventNode.eventStatus = "https://schema.org/EventScheduled";
  }
  if (EVENT_CONFIG.dates.endIso) {
    eventNode.endDate = EVENT_CONFIG.dates.endIso;
  }
  if (EVENT_CONFIG.venue.name) {
    eventNode.eventAttendanceMode = "https://schema.org/OfflineEventAttendanceMode";
    eventNode.location = {
      "@type": "Place",
      name: EVENT_CONFIG.venue.name,
      ...(EVENT_CONFIG.venue.city ||
      EVENT_CONFIG.venue.region ||
      EVENT_CONFIG.venue.country
        ? {
            address: {
              "@type": "PostalAddress",
              ...(EVENT_CONFIG.venue.city
                ? { addressLocality: EVENT_CONFIG.venue.city }
                : {}),
              ...(EVENT_CONFIG.venue.region
                ? { addressRegion: EVENT_CONFIG.venue.region }
                : {}),
              ...(EVENT_CONFIG.venue.country
                ? { addressCountry: EVENT_CONFIG.venue.country }
                : {}),
            },
          }
        : {}),
    };
  }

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
        inLanguage: SITE_CONFIG.locale.replace("_", "-"),
      },
      organizationNode,
      eventNode,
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
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-canvas text-ink selection:bg-signal selection:text-void">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
