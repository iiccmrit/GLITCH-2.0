/**
 * Centralized event configuration for GLITCH 2.0 (CMR Institute of Technology, Hyderabad).
 *
 * Last year's poster facts (GLITCH 1.0, Feb 20–21 2026) are kept clearly separated in
 * `EDITION_1_ARCHIVE` so unconfirmed GLITCH 2.0 details stay honestly labeled.
 */

export const UNCONFIRMED_LABEL = "Announcing Soon";

export type StationAccent = "orange" | "pink" | "yellow";

export interface TimelineStation {
  id: string;
  platform: string;
  accent: StationAccent;
  shortBadge: string;
  day: string;
  month: string;
  year: string;
  title: string;
  description: string;
  status: string;
  hasBriefDownload?: boolean;
  /** Optional ISO date string (YYYY-MM-DD) for .ics calendar download once confirmed. */
  isoDate?: string;
}

export interface ThemeCardItem {
  id: string;
  title: string;
  subtitle: string;
  accent: StationAccent;
  iconKey: "ai" | "agents" | "iot" | "health" | "fintech" | "open";
  status: string;
}

export interface PrizePodiumItem {
  id: string;
  rankLabel: string;
  amount: string;
  sublabel: string;
  tier: "silver" | "gold" | "bronze" | "blue";
  heightClass: string;
}

export interface RewardFlipCard {
  id: string;
  brand: string;
  valueLabel: string;
  detailHeading: string;
  description: string;
  badgeText: string;
  accent: "yellow" | "orange" | "pink";
}

export interface TeamPerson {
  id: string;
  name: string;
  role: string;
  department?: string;
  initials: string;
  linkedIn?: string;
  category: "ORGANISING" | "PATRONS" | "FACULTY" | "JURY";
  subteam?: "WEB" | "DESIGN" | "MEDIA" | "SPONSORSHIP" | "OPERATIONS";
}

export interface RunbookStep {
  number: string;
  title: string;
  description: string;
}

export interface FAQEntry {
  number: string;
  question: string;
  answer: string;
}

export const EVENT_CONFIG = {
  name: "GLITCH 2.0",
  edition: "Second Edition",
  editionCode: "2.0",
  subtitlePixel: "HACK TILL DAWN",
  formatLabel: "A 24 HOUR HACKATHON",
  tentativeDateBanner: "JANUARY 2027 · DATES TBA",
  eligibilityBadge: "Exclusive for CMRGI Students!",
  organizer: {
    institution: "CMR Institute of Technology",
    institutionShort: "CMRIT",
    institutionNote: "(UGC Autonomous) · Approved by AICTE · Affiliated to JNTUH · NBA & NAAC A+",
    name: "Institute Innovation Council",
    shortName: "IIC",
    handle: "@iic_cmrithyd",
    instagramUrl: "https://www.instagram.com/iic_cmrithyd/",
    addressLines: [
      "CMR Institute of Technology",
      "Kandlakoya, Medchal Road",
      "Hyderabad, Telangana 501401",
    ],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=CMR%20Institute%20of%20Technology%20Kandlakoya%20Hyderabad&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
  dates: {
    displayLabel: "January 2027 (Tentative)",
    startIso: null as string | null,
    endIso: null as string | null,
  },
  venue: {
    name: "CMRIT Campus, Hyderabad",
    shortName: "CMRIT",
    city: "Hyderabad",
    region: "Telangana",
    country: "IN",
  },
  participation: {
    registrationUrl: null as string | null,
    teamSizeLabel: UNCONFIRMED_LABEL,
    feeLabel: UNCONFIRMED_LABEL,
  },
  contact: {
    generalEmail: null as string | null,
    sponsorEmail: null as string | null,
  },
  marqueeItems: [
    "GLITCH 2.0 COMING JANUARY 2027",
    "24-HOUR INNOVATION HACKATHON",
    "HACK TILL DAWN",
    "CMRIT HYDERABAD · IIC PRESENTS",
    "TRACKS & REGISTRATIONS ANNOUNCING SOON",
    "BREAK THE DEFAULT",
  ],
} as const;

export const EDITION_1_ARCHIVE = {
  title: "GLITCH 1.0",
  dates: "20 & 21 Feb 2026",
  duration: "24 Hours",
  prizeHighlight: "₹10,000+",
  venue: "CMRIT Hyderabad",
  eligibility: "CMRGI Students",
  pastSponsors: ["GlobusIT", "Western Wings", "Ivy Overseas"],
  highlights: [
    {
      label: "Format",
      value: "24-Hour Overnight Sprint",
      note: "Hack Till Dawn edition hosted at CMRIT",
    },
    {
      label: "Prize Pool (1.0)",
      value: "₹10,000 Cash Prize",
      note: "GLITCH 2.0 prize pool announcing soon",
    },
    {
      label: "Community",
      value: "CMRGI Builders",
      note: "Student coders, designers & problem solvers",
    },
    {
      label: "Organized By",
      value: "IIC · CMRIT",
      note: "Institute Innovation Council (@iic_cmrithyd)",
    },
  ],
  archiveRecords: [
    { code: "G1-01", title: "GLITCH 1.0 Kickoff", meta: "20 Feb 2026 · CMRIT Campus", tag: "EDITION 01" },
    { code: "G1-02", title: "Hack Till Dawn Sprint", meta: "24-hour continuous build marathon", tag: "FORMAT" },
    { code: "G1-03", title: "Cash Prize Pool", meta: "₹10,000 winning pool awarded in 1.0", tag: "REWARDS" },
    { code: "G1-04", title: "GlobusIT", meta: "Edition 1.0 event sponsor", tag: "SPONSOR" },
    { code: "G1-05", title: "Western Wings", meta: "Edition 1.0 event sponsor", tag: "SPONSOR" },
    { code: "G1-06", title: "Ivy Overseas", meta: "Edition 1.0 study visa partner", tag: "SPONSOR" },
    { code: "G1-07", title: "CMRIT Leadership & IIC", meta: "Backed by Director, Principal & HODs", tag: "ORGANIZER" },
    { code: "G2-00", title: "GLITCH 2.0 Shortlist & Reg", meta: "Launching January 2027 · Dates TBA", tag: "UPCOMING" },
  ],
} as const;

export const NAV_ITEMS = [
  { index: "01", name: "MAIN", href: "#hero" },
  { index: "02", name: "THEMES", href: "#themes" },
  { index: "03", name: "PRIZES", href: "#prizes" },
  { index: "04", name: "TIMELINE", href: "#timeline" },
  { index: "05", name: "SPONSORS", href: "#sponsors" },
  { index: "06", name: "TEAM", href: "#team" },
  { index: "07", name: "RUNBOOK", href: "#runbook" },
  { index: "08", name: "FAQ", href: "#faq" },
] as const;

export const THEMES_LIST: ThemeCardItem[] = [
  {
    id: "ai-ml",
    title: "AI / ML",
    subtitle: "Models, vision & smart automation",
    accent: "orange",
    iconKey: "ai",
    status: "Proposed Track",
  },
  {
    id: "agentic-ai",
    title: "AGENTIC AI",
    subtitle: "Autonomous tools & multi-step workflows",
    accent: "pink",
    iconKey: "agents",
    status: "Proposed Track",
  },
  {
    id: "iot-sustainability",
    title: "IOT & GREEN TECH",
    subtitle: "Connected hardware & climate solutions",
    accent: "yellow",
    iconKey: "iot",
    status: "Proposed Track",
  },
  {
    id: "healthcare",
    title: "HEALTHCARE",
    subtitle: "Diagnostics, accessibility & wellbeing",
    accent: "orange",
    iconKey: "health",
    status: "Proposed Track",
  },
  {
    id: "fintech-web3",
    title: "FINTECH & WEB3",
    subtitle: "Trust layers, payments & digital security",
    accent: "pink",
    iconKey: "fintech",
    status: "Proposed Track",
  },
  {
    id: "open-innovation",
    title: "OPEN INNOVATION",
    subtitle: "Wildcard ideas that break the default",
    accent: "yellow",
    iconKey: "open",
    status: "Proposed Track",
  },
];

export const PRIZE_PODIUM: PrizePodiumItem[] = [
  {
    id: "runner-up-1",
    rankLabel: "1st Runner Up",
    amount: "TBA",
    sublabel: "Revealing soon",
    tier: "silver",
    heightClass: "md:mt-10",
  },
  {
    id: "winner",
    rankLabel: "Grand Winner",
    amount: "₹10K+",
    sublabel: "1.0 benchmark · 2.0 TBA",
    tier: "gold",
    heightClass: "md:mt-0",
  },
  {
    id: "runner-up-2",
    rankLabel: "2nd Runner Up",
    amount: "TBA",
    sublabel: "Revealing soon",
    tier: "bronze",
    heightClass: "md:mt-12",
  },
  {
    id: "special-award",
    rankLabel: "Best Fresh Idea",
    amount: "SWAG",
    sublabel: "Perks announcing soon",
    tier: "blue",
    heightClass: "md:mt-14",
  },
];

export const REWARD_CARDS: RewardFlipCard[] = [
  {
    id: "cash-pool",
    brand: "Cash Pool",
    valueLabel: "TBA",
    detailHeading: "REWARD DETAILS",
    description:
      "Last year's GLITCH 1.0 awarded ₹10,000 in cash prizes. GLITCH 2.0's upgraded prize pool will be revealed before registrations open.",
    badgeText: "2.0 REVEAL SOON",
    accent: "yellow",
  },
  {
    id: "cloud-credits",
    brand: "Partner Perks",
    valueLabel: "SOON",
    detailHeading: "SPONSOR DETAILS",
    description:
      "Sponsor-backed credits, tooling licenses, and developer goodies are currently being finalized with Edition 2.0 partners.",
    badgeText: "OPEN FOR SPONSORS",
    accent: "orange",
  },
  {
    id: "certificates",
    brand: "Certificates",
    valueLabel: "ALL",
    detailHeading: "RECOGNITION",
    description:
      "Official participation and winner recognition under the Institute Innovation Council (IIC), CMRIT Hyderabad.",
    badgeText: "IIC CMRIT",
    accent: "pink",
  },
  {
    id: "mentor-access",
    brand: "Mentorship",
    valueLabel: "24H",
    detailHeading: "HACKATHON SUPPORT",
    description:
      "Round-the-clock faculty and mentor check-ins across our proposed 24-hour Hack Till Dawn sprint window.",
    badgeText: "ON CAMPUS",
    accent: "yellow",
  },
  {
    id: "swag-kits",
    brand: "Event Swag",
    valueLabel: "TBA",
    detailHeading: "SWAG DETAILS",
    description:
      "Stickers, badges, and GLITCH 2.0 edition collectibles — final kit contents announced with the official brochure.",
    badgeText: "EDITION 02",
    accent: "orange",
  },
];

export const TIMELINE_STATIONS: TimelineStation[] = [
  {
    id: "registration-starts",
    platform: "PLATFORM 01",
    accent: "orange",
    shortBadge: "TBA",
    day: "--",
    month: "DEC",
    year: "2026",
    title: "Registrations Open",
    description:
      "Official portal opens for CMRGI student teams with eligibility rules and team guidelines.",
    status: "ANNOUNCING SOON",
  },
  {
    id: "theme-reveal",
    platform: "PLATFORM 02",
    accent: "pink",
    shortBadge: "TBA",
    day: "--",
    month: "DEC",
    year: "2026",
    title: "Themes & Rules Drop",
    description:
      "Final problem tracks, judging rubrics, and submission formats published by IIC CMRIT.",
    status: "ANNOUNCING SOON",
  },
  {
    id: "idea-submissions",
    platform: "PLATFORM 03",
    accent: "yellow",
    shortBadge: "JAN",
    day: "--",
    month: "JAN",
    year: "2027",
    title: "Idea Submission Window",
    description:
      "Teams submit their concept pitch decks before the shortlisting cutoff date.",
    status: "PLANNED · JAN 2027",
  },
  {
    id: "registration-deadline",
    platform: "PLATFORM 04",
    accent: "orange",
    shortBadge: "JAN",
    day: "--",
    month: "JAN",
    year: "2027",
    title: "Registration Deadline",
    description:
      "Final call to lock in your squad roster and submit your idea proposal.",
    status: "PLANNED · JAN 2027",
  },
  {
    id: "shortlist-announcement",
    platform: "PLATFORM 05",
    accent: "pink",
    shortBadge: "JAN",
    day: "--",
    month: "JAN",
    year: "2027",
    title: "Shortlisted Teams",
    description:
      "Selected teams announced on the portal and @iic_cmrithyd with campus reporting instructions.",
    status: "PLANNED · JAN 2027",
    hasBriefDownload: true,
  },
  {
    id: "hacking-starts",
    platform: "PLATFORM 06",
    accent: "yellow",
    shortBadge: "DAY 1",
    day: "--",
    month: "JAN",
    year: "2027",
    title: "Hack Till Dawn Begins",
    description:
      "Check-in at CMRIT Campus and kick off the 24-hour continuous build marathon.",
    status: "24-HOUR SPRINT",
  },
  {
    id: "final-submission",
    platform: "PLATFORM 07",
    accent: "orange",
    shortBadge: "DAY 2",
    day: "--",
    month: "JAN",
    year: "2027",
    title: "Final Code Freeze",
    description:
      "Push final repos, demo videos, and pitch decks before the morning clock hits zero.",
    status: "DAY 2 MORNING",
  },
  {
    id: "final-results",
    platform: "PLATFORM 08",
    accent: "pink",
    shortBadge: "FINALE",
    day: "--",
    month: "JAN",
    year: "2027",
    title: "Demos & Results",
    description:
      "Live jury demos, awards ceremony, and crowning the GLITCH 2.0 champions.",
    status: "CLOSING CEREMONY",
  },
];

export const TEAM_MEMBERS: TeamPerson[] = [
  // Patrons & IIC Leadership (confirmed from last year's CMRIT poster)
  {
    id: "janga-reddy",
    name: "Dr. M. Janga Reddy",
    role: "Director",
    department: "CMRIT Hyderabad",
    initials: "JR",
    category: "PATRONS",
  },
  {
    id: "sathyanarayana",
    name: "Dr. B. Sathyanarayana",
    role: "Principal & IIC President",
    department: "CMRIT Hyderabad",
    initials: "BS",
    category: "PATRONS",
  },
  {
    id: "pavan-kumar",
    name: "Prof. P. Pavan Kumar",
    role: "IIC Vice President",
    department: "CMRIT Hyderabad",
    initials: "PK",
    category: "PATRONS",
  },
  {
    id: "venkat-ramana",
    name: "Mr. G. Venkat Ramana",
    role: "IIC Convener",
    department: "CMRIT Hyderabad",
    initials: "VR",
    category: "PATRONS",
  },
  // Heads of Departments (from CMRIT poster)
  {
    id: "pradeep",
    name: "Dr. Pradeep",
    role: "Head of Department",
    department: "CSE Dept",
    initials: "PR",
    category: "FACULTY",
  },
  {
    id: "prakash",
    name: "Prof. A. Prakash",
    role: "Head of Department",
    department: "CSE Dept",
    initials: "AP",
    category: "FACULTY",
  },
  {
    id: "srinivas",
    name: "Dr. P. Srinivas",
    role: "Head of Department",
    department: "CSM Dept",
    initials: "PS",
    category: "FACULTY",
  },
  {
    id: "nirmal-kumar",
    name: "Dr. Nirmal Kumar",
    role: "Head of Department",
    department: "CSD Dept",
    initials: "NK",
    category: "FACULTY",
  },
  {
    id: "niranjan-reddy",
    name: "Dr. Niranjan Reddy",
    role: "Head of Department",
    department: "ECE Dept",
    initials: "NR",
    category: "FACULTY",
  },
  // Organizing Student Crew placeholders (honest TBA until announced)
  {
    id: "lead-web",
    name: "Lead Announcing Soon",
    role: "Student Coordinator",
    department: "IIC CMRIT",
    initials: "01",
    category: "ORGANISING",
    subteam: "WEB",
  },
  {
    id: "lead-design",
    name: "Design Crew TBA",
    role: "Visual & Poster Lead",
    department: "IIC CMRIT",
    initials: "02",
    category: "ORGANISING",
    subteam: "DESIGN",
  },
  {
    id: "lead-media",
    name: "Media Crew TBA",
    role: "Content & Coverage",
    department: "@iic_cmrithyd",
    initials: "03",
    category: "ORGANISING",
    subteam: "MEDIA",
  },
  {
    id: "lead-ops",
    name: "Operations Crew TBA",
    role: "Stage & Logistics",
    department: "CMRIT Campus",
    initials: "04",
    category: "ORGANISING",
    subteam: "OPERATIONS",
  },
  // Jury
  {
    id: "jury-1",
    name: "Industry Jury TBA",
    role: "Evaluation Panel",
    department: "Announcing Jan 2027",
    initials: "J1",
    category: "JURY",
  },
  {
    id: "jury-2",
    name: "Alumni Mentors TBA",
    role: "Technical Review",
    department: "Announcing Jan 2027",
    initials: "J2",
    category: "JURY",
  },
];

export const RUNBOOK_STEPS: RunbookStep[] = [
  {
    number: "01",
    title: "Follow @iic_cmrithyd",
    description:
      "Turn on notifications for the official registration drop, tentative January 2027 dates, and announcements.",
  },
  {
    number: "02",
    title: "Form Your Squad",
    description:
      "Gather builders, designers, and problem-solvers. Exact team size limits will be confirmed when registration opens.",
  },
  {
    number: "03",
    title: "Pick a Proposed Track",
    description:
      "Explore AI/ML, Agentic AI, IoT & Green Tech, Healthcare, FinTech & Web3, or Open Innovation.",
  },
  {
    number: "04",
    title: "Draft Your Idea Pitch",
    description:
      "Prepare a concise problem statement, technical architecture, and prototype plan for shortlisting if applicable.",
  },
  {
    number: "05",
    title: "Submit Before Deadline",
    description:
      "Complete the official form before the cutoff date listed on Platform 04 of the railway timeline.",
  },
  {
    number: "06",
    title: "Shortlist Confirmation",
    description:
      "Watch for selected squad announcements and venue check-in instructions for CMRIT Campus.",
  },
  {
    number: "07",
    title: "Hack Till Dawn (24 Hrs)",
    description:
      "Arrive with chargers, laptops, and fresh caffeine energy for the overnight sprint at CMRIT.",
  },
  {
    number: "08",
    title: "Demo & Win",
    description:
      "Present your working prototype to the judging panel and compete for GLITCH 2.0 honors.",
  },
];

export const FAQ_ITEMS: FAQEntry[] = [
  {
    number: "01",
    question: "What is GLITCH 2.0?",
    answer:
      "GLITCH 2.0 is the second edition of the 24-hour 'Hack Till Dawn' innovation hackathon organized by the Institute Innovation Council (IIC) at CMR Institute of Technology (CMRIT), Hyderabad.",
  },
  {
    number: "02",
    question: "When is GLITCH 2.0 happening?",
    answer:
      "We are currently planning GLITCH 2.0 for January 2027. Exact dates and the full hour-by-hour schedule will be locked in and announced on this site and @iic_cmrithyd.",
  },
  {
    number: "03",
    question: "Where will the hackathon take place?",
    answer:
      "CMR Institute of Technology (CMRIT) Campus, Kandlakoya, Medchal Road, Hyderabad, Telangana 501401.",
  },
  {
    number: "04",
    question: "Who is eligible to participate?",
    answer:
      "Last year's GLITCH 1.0 was exclusive for CMRGI students. Final eligibility criteria for GLITCH 2.0 will be confirmed with the official registration launch.",
  },
  {
    number: "05",
    question: "How long is the hackathon?",
    answer:
      "Following last year's signature format, GLITCH is a 24-hour 'Hack Till Dawn' sprint designed for focused prototyping and live morning demos.",
  },
  {
    number: "06",
    question: "What are the tracks and themes?",
    answer:
      "Six proposed focus areas are listed in the Themes section (AI/ML, Agentic AI, IoT & Green Tech, Healthcare, FinTech & Web3, and Open Innovation). Final problem statements will be revealed before kickoff.",
  },
  {
    number: "07",
    question: "What was the prize pool last year?",
    answer:
      "GLITCH 1.0 (Feb 20–21, 2026) awarded a ₹10,000 cash prize pool. The official GLITCH 2.0 prize pool, sponsor perks, and swag details are announcing soon.",
  },
  {
    number: "08",
    question: "How do we register or partner as a sponsor?",
    answer:
      "Registrations and Edition 2.0 sponsorship decks are launching soon. Follow @iic_cmrithyd on Instagram for the fastest updates and official contact details.",
  },
];
