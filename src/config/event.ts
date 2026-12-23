/**
 * Centralized event configuration for GLITCH 2.0.
 *
 * IMPORTANT: Never invent or publish unconfirmed event facts. Fields set to
 * `null` or empty arrays intentionally render editable "Announcing Soon" states
 * and are omitted from Schema.org structured data until officially confirmed.
 */

export interface TimelineMilestone {
  id: string;
  number: string;
  code: string;
  title: string;
  dateLabel: string;
  description: string;
  status: "upcoming" | "live" | "completed" | "tba";
  isPrimary?: boolean;
}

export interface TrackItem {
  number: string;
  slug: string;
  title: string;
  summary: string;
  tags: string[];
  accent: "signal" | "prism";
  confirmed: boolean;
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
  /** Soft light backdrop plate for dark marks that need contrast on obsidian surfaces. */
  plateVariant: "light" | "dark";
  websiteUrl: string;
  altText: string;
  summary: string;
  note?: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  category: TeamCategory;
  initials: string;
  photoUrl?: string;
  linkedinUrl?: string;
  githubUrl?: string;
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
  /**
   * Set the official organizing team name once confirmed
   * (replacing the previous edition's team identity).
   * When `null`, the site cleanly displays "Announcing Soon".
   */
  organizingTeamName: null as string | null,

  /** Confirmed tagline & editorial lead copy */
  tagline: "BREAK THE DEFAULT.",
  heroSummary:
    "The second edition of GLITCH — an innovation hackathon under the Institute Innovation Council where curious builders challenge assumptions, experiment boldly, and ship what comes next.",

  /**
   * Event schedule & logistics — keep `null` until officially confirmed.
   * When `dates.startIso` is set to a valid ISO-8601 string with timezone
   * (e.g. "2027-02-14T09:00:00+05:30"), the hero live countdown activates automatically.
   */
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
    registrationStatusLabel: "Opening Soon",
  },

  /**
   * Verified official contacts & social links.
   * Keep `null` / empty until IIC confirms GLITCH 2.0 channels.
   */
  contact: {
    generalEmail: null as string | null,
    sponsorEmail: null as string | null,
  },

  socials: [] as SocialLink[],

  /**
   * Prize pool vault.
   * Flip `revealed` to `true` and supply confirmed `amountLabel` when finalized.
   */
  prizePool: {
    revealed: false,
    amountLabel: null as string | null,
    currency: null as string | null,
    summary:
      "The official prize pool and reward breakdown for GLITCH 2.0 will be unveiled by the Institute Innovation Council. Stay tuned for announcements.",
    categories: [] as Array<{
      id: string;
      rank: string;
      title: string;
      amountLabel: string;
    }>,
  },

  /**
   * Tracks / Domains.
   * Previous edition tracks (AI, Healthcare, FinTech, Education, Open Innovation)
   * are held back until confirmed for GLITCH 2.0. Populate `confirmedTracks` once
   * IIC approves them. Do not add dead `/problems/*` links until pages exist.
   */
  tracksConfirmed: false,
  confirmedTracks: [] as TrackItem[],
  pendingTrackSlots: 5,

  /**
   * Confirmed sponsors & partners.
   * Populate this array once official sponsorships are confirmed for GLITCH 2.0.
   */
  sponsors: [] as SponsorItem[],

  /**
   * Organizing team members.
   * Populate once official roles, photos, and verified links are confirmed under IIC.
   */
  teamMembers: [] as TeamMember[],
  teamPlaceholderSlots: 4,
} as const;

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "registrations-open",
    number: "01",
    code: "NODE // 01",
    title: "Registrations Open",
    dateLabel: "Announcing Soon",
    description:
      "The official registration window and participation guidelines will be published here once finalized.",
    status: "tba",
  },
  {
    id: "registrations-close",
    number: "02",
    code: "NODE // 02",
    title: "Registrations Close",
    dateLabel: "Announcing Soon",
    description:
      "Final deadline for teams to complete their GLITCH 2.0 submission and confirm roster details.",
    status: "tba",
  },
  {
    id: "shortlisting",
    number: "03",
    code: "NODE // 03",
    title: "Shortlisting",
    dateLabel: "Announcing Soon",
    description:
      "Evaluation and confirmation updates if shortlisting is conducted for this edition.",
    status: "tba",
  },
  {
    id: "event-begins",
    number: "04",
    code: "NODE // 04",
    title: "GLITCH 2.0 Begins",
    dateLabel: "Announcing Soon",
    description:
      "Kickoff of the second edition under the Institute Innovation Council. Schedule and venue details forthcoming.",
    status: "tba",
    isPrimary: true,
  },
  {
    id: "project-submission",
    number: "05",
    code: "NODE // 05",
    title: "Project Submission",
    dateLabel: "Announcing Soon",
    description:
      "Code freeze and final project handoff. Submission format and exact deadline will be shared with registered teams.",
    status: "tba",
  },
  {
    id: "judging",
    number: "06",
    code: "NODE // 06",
    title: "Judging",
    dateLabel: "Announcing Soon",
    description:
      "Live demos and evaluation based on official judging criteria released ahead of the event.",
    status: "tba",
  },
  {
    id: "results",
    number: "07",
    code: "NODE // 07",
    title: "Results",
    dateLabel: "Announcing Soon",
    description:
      "Closing ceremony and announcement of winning teams for GLITCH 2.0.",
    status: "tba",
  },
];

export const EXPERIENCE_PILLARS = [
  {
    number: "01",
    code: "EXP // 01",
    title: "Experimentation",
    description:
      "Step outside familiar templates. Test bold hypotheses, break assumptions, and explore unconventional technical directions.",
    tag: "Mindset",
  },
  {
    number: "02",
    code: "EXP // 02",
    title: "Building & Prototyping",
    description:
      "Move swiftly from rough sketch to tangible prototype. Focus on execution, clarity of thought, and solutions people can actually try.",
    tag: "Execution",
  },
  {
    number: "03",
    code: "EXP // 03",
    title: "Collaboration",
    description:
      "Pair engineering rigor with sharp design and clear storytelling. Strong ideas come alive when diverse perspectives build side by side.",
    tag: "Teamwork",
  },
  {
    number: "04",
    code: "EXP // 04",
    title: "Mentorship & Guidance",
    description:
      "Structured feedback loops and checkpoint reviews help teams refine scope, unblock tough problems, and sharpen product thinking.",
    tag: "Direction",
  },
  {
    number: "05",
    code: "EXP // 05",
    title: "Networking & Exchange",
    description:
      "Connect with builders, problem-solvers, and innovators brought together under the Institute Innovation Council ecosystem.",
    tag: "Community",
  },
  {
    number: "06",
    code: "EXP // 06",
    title: "Real-World Innovation",
    description:
      "Prioritize usefulness over buzzwords. Design systems, tools, and workflows that respond to genuine challenges with craft.",
    tag: "Impact",
  },
] as const;

export const ABOUT_PRINCIPLES = [
  {
    number: "01",
    label: "QUESTION",
    description:
      "Treat defaults as starting points, not ceilings. Dissect what exists before deciding what deserves to be built.",
  },
  {
    number: "02",
    label: "PROTOTYPE",
    description:
      "Turn abstract ambition into working demos through rapid iteration, honest critique, and focused engineering.",
  },
  {
    number: "03",
    label: "DISRUPT",
    description:
      "Ship ideas that stand out for their originality, technical depth, and relevance beyond a single weekend.",
  },
] as const;

export const NAV_LINKS = [
  { name: "About", href: "#about", index: "01" },
  { name: "Experience", href: "#experience", index: "02" },
  { name: "Tracks", href: "#tracks", index: "03" },
  { name: "Timeline", href: "#timeline", index: "04" },
  { name: "Prizes", href: "#prizes", index: "05" },
  { name: "Sponsors", href: "#sponsors", index: "06" },
  { name: "Team", href: "#team", index: "07" },
  { name: "FAQ", href: "#faq", index: "08" },
] as const;

export const FAQ_ITEMS: FAQEntry[] = [
  {
    number: "01",
    question: "What is GLITCH 2.0?",
    answer:
      "GLITCH 2.0 is the second edition of GLITCH — an innovation hackathon organized under the Institute Innovation Council (IIC), designed for builders who want to challenge conventional solutions and ship experimental ideas.",
  },
  {
    number: "02",
    question: "Who organizes GLITCH 2.0?",
    answer:
      "GLITCH 2.0 is organized under the Institute Innovation Council (IIC). Details on the official organizing team name and leads will be announced soon.",
  },
  {
    number: "03",
    question: "When and where will GLITCH 2.0 take place?",
    answer:
      "Event dates, duration, format, and venue details are announcing soon. Check this page regularly for official updates.",
  },
  {
    number: "04",
    question: "How do I register and what is the fee?",
    answer:
      "The official registration link, platform, deadline, and registration fee details are announcing soon and will be linked directly from the Register Now buttons once open.",
  },
  {
    number: "05",
    question: "What is the allowed team size?",
    answer:
      "Team size rules and eligibility criteria are announcing soon. Official participation guidelines will be published alongside registration.",
  },
  {
    number: "06",
    question: "What are the tracks and problem statements?",
    answer:
      "Official tracks and challenge details for GLITCH 2.0 are being finalized and will be revealed in the Tracks section once confirmed.",
  },
  {
    number: "07",
    question: "Will there be a prize pool or additional rewards?",
    answer:
      "The official prize pool and any confirmed awards, recognitions, or partner benefits will be announced once finalized. No unconfirmed perks are promised ahead of the official release.",
  },
  {
    number: "08",
    question: "How can organizations sponsor or partner with GLITCH 2.0?",
    answer:
      "Organizations interested in partnering with GLITCH 2.0 can track updates in the Sponsors section. Official sponsorship contact details will be published here once confirmed by the organizing team.",
  },
];
