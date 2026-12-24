/**
 * Centralized site & domain configuration for GLITCH 2.0.
 */

const RAW_SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://glitch-2-o.vercel.app";

export const SITE_URL = RAW_SITE_URL.replace(/\/+$/, "");

export const SITE_CONFIG = {
  url: SITE_URL,
  name: "GLITCH 2.0",
  shortName: "GLITCH 2.0",
  editionLabel: "Edition 02",
  tagline: "Hack Till Dawn.",
  title: "GLITCH 2.0 — 24-Hour Hackathon | IIC CMRIT Hyderabad",
  description:
    "GLITCH 2.0 is the second edition of the 24-hour innovation hackathon presented by the Institute Innovation Council (IIC), CMR Institute of Technology, Hyderabad. Planned for February 2027.",
  shortDescription:
    "24-hour innovation hackathon by IIC, CMR Institute of Technology, Hyderabad. Planned for February 2027 — registrations opening soon.",
  locale: "en_IN",
  language: "en",
  themeColor: "#F1F0D5",
  backgroundColor: "#F1F0D5",
  organizerName: "Institute Innovation Council, CMRIT",
  organizerShortName: "IIC CMRIT",
  instagramHandle: "@iic_cmrithyd",
  instagramUrl: "https://www.instagram.com/iic_cmrithyd/",
  keywords: [
    "GLITCH 2.0",
    "GLITCH hackathon",
    "CMRIT hackathon",
    "CMR Institute of Technology",
    "Institute Innovation Council",
    "IIC CMRIT",
    "24 hour hackathon Hyderabad",
    "Hack Till Dawn",
  ],
} as const;

export function absoluteUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? `${SITE_CONFIG.url}/` : `${SITE_CONFIG.url}${normalized}`;
}
