/**
 * Centralized site & domain configuration for GLITCH 2.0.
 *
 * Update `NEXT_PUBLIC_SITE_URL` in your Vercel environment variables (or change
 * the fallback below) when a new official domain is assigned. Canonical URLs,
 * metadataBase, Open Graph tags, sitemap.xml, robots.txt, and Schema.org
 * JSON-LD all derive from this single source of truth.
 */

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://catalyst26.vercel.app";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const SITE_CONFIG = {
  url: SITE_URL,
  name: "GLITCH 2.0",
  shortName: "GLITCH 2.0",
  editionLabel: "Second Edition",
  tagline: "BREAK THE DEFAULT.",
  title: "GLITCH 2.0 — Second Edition Hackathon | Institute Innovation Council",
  description:
    "GLITCH 2.0 is the second edition of GLITCH, an experimental innovation hackathon organized under the Institute Innovation Council (IIC). Dates, venue, tracks, and registration details announcing soon.",
  shortDescription:
    "Second edition innovation hackathon under the Institute Innovation Council (IIC). Break the default and turn unconventional ideas into real solutions.",
  locale: "en_IN",
  language: "en",
  themeColor: "#0B0D12",
  backgroundColor: "#06070A",
  organizerName: "Institute Innovation Council",
  organizerShortName: "IIC",
  keywords: [
    "GLITCH 2.0",
    "GLITCH 2.0 hackathon",
    "GLITCH hackathon second edition",
    "Institute Innovation Council hackathon",
    "IIC hackathon",
    "innovation hackathon",
    "student hackathon",
  ],
} as const;

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_CONFIG.url}/` : `${SITE_CONFIG.url}${normalized}`;
}
