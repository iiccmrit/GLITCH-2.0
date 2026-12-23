/**
 * Centralized event configuration for GLITCH 2.0.
 *
 * ACCURACY RULE: Never invent or publish unconfirmed event facts.
 * Unknown fields stay `null` or empty arrays and consistently display
 * `UNCONFIRMED_LABEL` ("Announcing Soon"). They are omitted from Schema.org
 * structured data until officially confirmed.
 */

export const UNCONFIRMED_LABEL = "Announcing Soon";

export interface TimelineMilestone {
  id: string;
  number: string;
  chapter: string;
  title: string;
  dateLabel: string;
  description: string;
  isPrimary?: boolean;
}

export interface TrackItem {
  number: string;
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  accent: "violet" | "cyan";
  /** Only set when a real destination page exists. */
  href?: string;
}

export interface SponsorItem {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  logoWidth: number;
  logoHeight: number;
  plateVariant: "light" | "dark";
  websiteUrl: string;
  altText: string;
  summary: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: TeamCategory;
  initials: string;
  photoUrl?: string;
  linkedinUrl?: string;
  email?: string;
}

export type TeamCategory = "Core Team" | "Faculty" | "Mentors";

export interface FAQEntry {
  number: string;
  question: string;
  answer: string;
}

export interface SocialLink {
  id: "linkedin" | "instagram" | "github" | "x" | "discord";
  label: string;
  href: string;
}

export const EVENT_CONFIG = {
  name: "GLITCH 2.0",
  edition: "Second Edition",
  editionCode: "ED.02",
  organizer: {
    name: "Institute Innovation Council",
    shortName: "IIC",
  },
  /** Set once officially confirmed. When `null`, displays `UNCONFIRMED_LABEL`. */
  organizingTeamName: null as string | null,

  tagline: "Break the default.",
  heroSummary:
    "The second edition of an innovation hackathon organized by the Institute Innovation Council (IIC) — a welcoming space to question familiar patterns, test bold ideas, and build something real.",

  dates: {
    displayLabel: null as string | null,
    startIso: null as string | null,
    endIso: null as string | null,
    durationLabel: null as string | null,
    registrationDeadlineLabel: null as string | null,
  },

  venue: {
    name: null as string | null,
    city: null as string | null,
    region: null as string | null,
    country: null as string | null,
    modeLabel: null as string | null,
  },

  participation: {
    teamSizeLabel: null as string | null,
    registrationFeeLabel: null as string | null,
    registrationPlatform: null as string | null,
    registrationUrl: null as string | null,
  },

  contact: {
    generalEmail: null as string | null,
    sponsorEmail: null as string | null,
  },

  socials: [] as SocialLink[],

  prizePool: {
    revealed: false,
    amountLabel: null as string | null,
    summary:
      "Official prize details and confirmed awards will be shared here once announced by the Institute Innovation Council (IIC).",
    categories: [] as Array<{
      id: string;
      rank: string;
      title: string;
      amountLabel: string;
    }>,
  },

  /** Add confirmed tracks only. Leave empty to display a single announcement panel. */
  tracksConfirmed: false,
  confirmedTracks: [] as TrackItem[],

  /** Add confirmed sponsors only. Leave empty to display a single announcement panel. */
  sponsors: [] as SponsorItem[],

  /** Add confirmed team members only. Leave empty to display the IIC organizer panel. */
  teamMembers: [] as TeamMember[],
} as const;

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "registrations-open",
    number: "01",
    chapter: "Before",
    title: "Registrations open",
    dateLabel: UNCONFIRMED_LABEL,
    description:
      "Official registration link, eligibility rules, and participation details will be posted here.",
  },
  {
    id: "registrations-close",
    number: "02",
    chapter: "Before",
    title: "Registrations close",
    dateLabel: UNCONFIRMED_LABEL,
    description:
      "Final date for submitting participation details once the schedule is confirmed.",
  },
  {
    id: "shortlisting",
    number: "03",
    chapter: "Review",
    title: "Shortlisting",
    dateLabel: UNCONFIRMED_LABEL,
    description:
      "Confirmation updates if shortlisting is used for this edition.",
  },
  {
    id: "event-begins",
    number: "04",
    chapter: "Build",
    title: "GLITCH 2.0 begins",
    dateLabel: UNCONFIRMED_LABEL,
    description:
      "Kickoff of the second edition organized by the Institute Innovation Council (IIC).",
    isPrimary: true,
  },
  {
    id: "project-submission",
    number: "05",
    chapter: "Build",
    title: "Project submission",
    dateLabel: UNCONFIRMED_LABEL,
    description:
      "Final prototype handoff. Submission guidelines will be confirmed ahead of the event.",
  },
  {
    id: "judging",
    number: "06",
    chapter: "Present",
    title: "Judging & demos",
    dateLabel: UNCONFIRMED_LABEL,
    description:
      "Project presentations and evaluation criteria will be shared prior to judging.",
  },
  {
    id: "results",
    number: "07",
    chapter: "Outcome",
    title: "Results",
    dateLabel: UNCONFIRMED_LABEL,
    description:
      "Announcement of outcomes for GLITCH 2.0 once judging concludes.",
  },
];

/** Carefully qualified themes — zero unconfirmed perks, facilities, or guarantees. */
export const EXPERIENCE_PILLARS = [
  {
    number: "01",
    title: "Question the default",
    description:
      "Start with honest curiosity. Look past the first obvious solution and reframe the problem before writing a single line.",
    tag: "Mindset",
    accent: "violet" as const,
  },
  {
    number: "02",
    title: "Sketch, test, iterate",
    description:
      "Turn rough ideas into tangible prototypes you can run, test, and refine quickly — learning directly through building.",
    tag: "Prototyping",
    accent: "cyan" as const,
  },
  {
    number: "03",
    title: "Think beyond templates",
    description:
      "Explore unconventional angles and practical engineering trade-offs rather than repeating familiar hackathon clichés.",
    tag: "Exploration",
    accent: "violet" as const,
  },
  {
    number: "04",
    title: "Share what works",
    description:
      "Focus on clear demos and honest problem solving. Specific schedule, guidance, and community formats are Announcing Soon.",
    tag: "Demo focus",
    accent: "cyan" as const,
  },
];

export const ABOUT_PRINCIPLES = [
  {
    number: "01",
    title: "Question",
    description:
      "Treat defaults as starting points, not fixed rules. Examine why something works the way it does before deciding what to build.",
  },
  {
    number: "02",
    title: "Explore",
    description:
      "Leave room for curiosity, rough drafts, and unexpected directions as you move from an idea to a clear concept.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Bring ideas down to earth as working prototypes that can be tested, critiqued, and explained clearly.",
  },
] as const;

/** Compact primary navigation links matching on-page section order. */
export const PRIMARY_NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Tracks", href: "#tracks" },
  { name: "Timeline", href: "#timeline" },
  { name: "Prizes", href: "#prizes" },
  { name: "FAQ", href: "#faq" },
] as const;

/** Full footer navigation including secondary info sections. */
export const FOOTER_NAV_LINKS = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Tracks", href: "#tracks" },
  { name: "Timeline", href: "#timeline" },
  { name: "Prizes", href: "#prizes" },
  { name: "Sponsors", href: "#sponsors" },
  { name: "Team", href: "#team" },
  { name: "Registration", href: "#registration" },
  { name: "FAQ", href: "#faq" },
] as const;

export const FAQ_ITEMS: FAQEntry[] = [
  {
    number: "01",
    question: "What is GLITCH 2.0?",
    answer:
      "GLITCH 2.0 is the second edition of an innovation hackathon organized by the Institute Innovation Council (IIC). Its guiding idea is “Break the default.”",
  },
  {
    number: "02",
    question: "Who organizes GLITCH 2.0?",
    answer:
      "GLITCH 2.0 is organized by the Institute Innovation Council (IIC). The official organizing team details are Announcing Soon.",
  },
  {
    number: "03",
    question: "When and where will it take place?",
    answer:
      "Dates, venue, format, and duration are Announcing Soon. Verified logistics will appear in the Event Facts panel and Timeline once confirmed.",
  },
  {
    number: "04",
    question: "How can I register, and is there a fee?",
    answer:
      "Registration status, the official link, deadlines, eligibility, and any fee information are Announcing Soon. No registration link is live yet.",
  },
  {
    number: "05",
    question: "What is the team size?",
    answer:
      "Team size rules and participation guidelines are Announcing Soon.",
  },
  {
    number: "06",
    question: "What are the tracks and problem statements?",
    answer:
      "Tracks and domains for the second edition are Announcing Soon and will be published in the Tracks section once confirmed.",
  },
  {
    number: "07",
    question: "What prizes or benefits are confirmed?",
    answer:
      "Official prizes and any confirmed participant details are Announcing Soon. This page only lists information that has been verified.",
  },
  {
    number: "08",
    question: "How can I contact the organizers or sponsor the event?",
    answer:
      "Official contact and sponsorship details are Announcing Soon and will be added to the Sponsors section and Footer once confirmed.",
  },
];
