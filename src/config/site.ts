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
    "GLITCH 2.0 is a two-round, 24-hour offline innovation hackathon presented by the Institute Innovation Council (IIC), CMR Institute of Technology, Hyderabad. Registrations open in the first week of January 2027. Round 01 (PPT idea submission) is free; shortlisted participants pay ₹650 per participant for Round 02. Final round date reveal coming soon.",
  shortDescription:
    "Two-round 24-hour offline hackathon at CMRIT Hyderabad. Registrations open in the first week of January 2027. Final round — date reveal coming soon.",
  locale: "en_IN",
  language: "en",
  themeColor: "#F1F0D5",
  backgroundColor: "#F1F0D5",
  organizerName: "Institute Innovation Council, CMRIT",
  organizerShortName: "IIC CMRIT",
  instagramHandle: "@iic_cmrithyd",
  instagramUrl: "https://www.instagram.com/iic_cmrithyd/",
  linkedinUrl: "https://www.linkedin.com/in/iic-cmrit",
  youtubeHandle: "@IICCMRIT",
  youtubeUrl: "https://www.youtube.com/@IICCMRIT",
  contactEmail: "iiccmrit@cmritonline.ac.in",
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
