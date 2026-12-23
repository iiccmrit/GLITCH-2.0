/**
 * Centralized site & domain configuration for GLITCH 2.0.
 *
 * Update `NEXT_PUBLIC_SITE_URL` in Vercel (or the fallback below) if the
 * canonical domain changes. Canonical URLs, metadataBase, Open Graph tags,
 * sitemap.xml, robots.txt, and Schema.org JSON-LD all derive from this file.
 */

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://glitch-2-o.vercel.app";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const SITE_CONFIG = {
  url: SITE_URL,
  name: "GLITCH 2.0",
  shortName: "GLITCH 2.0",
  editionLabel: "Second Edition",
  tagline: "Break the default.",
  title: "GLITCH 2.0 — Second Edition Hackathon | Institute Innovation Council",
  description:
    "GLITCH 2.0 is the second edition of an innovation hackathon organized by the Institute Innovation Council (IIC). Break the default. Event dates, venue, tracks, and registration details are Announcing Soon.",
  shortDescription:
    "Second edition innovation hackathon by the Institute Innovation Council (IIC). Break the default.",
  locale: "en_IN",
  language: "en",
  themeColor: "#F7F6F2",
  backgroundColor: "#F7F6F2",
  organizerName: "Institute Innovation Council",
  organizerShortName: "IIC",
  keywords: [
    "GLITCH 2.0",
    "GLITCH 2.0 hackathon",
    "GLITCH second edition",
    "Institute Innovation Council",
    "IIC hackathon",
    "innovation hackathon",
  ],
} as const;

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_CONFIG.url}/` : `${SITE_CONFIG.url}${normalized}`;
}
