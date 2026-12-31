/**
 * Centralized event configuration for GLITCH 2.0 (CMR Institute of Technology, Hyderabad).
 *
 * Last year's poster facts (GLITCH 1.0, Feb 20–21 2026) are kept clearly separated in
 * `EDITION_1_ARCHIVE` so unconfirmed GLITCH 2.0 details stay honestly labeled.
 *
 * GLITCH 2.0 finalized schedule: registrations open first week of January 2027,
 * offline 24-hour final round takes place 19–20 February 2027 at CMRIT Hyderabad.
 */

export const UNCONFIRMED_LABEL = "Coming Soon";

export type StationAccent = "purple" | "green" | "tangerine";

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
  tier: "silver" | "gold" | "bronze" | "purple";
  heightClass: string;
}

export interface RewardFlipCard {
  id: string;
  brand: string;
  valueLabel: string;
  detailHeading: string;
  description: string;
  badgeText: string;
  accent: StationAccent;
}

export interface TeamPerson {
  id: string;
  name: string;
  role: string;
  department?: string;
  initials: string;
  linkedIn?: string;
  category: "ORGANISING" | "JURY";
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
  formatLabel: "24-HOUR OFFLINE HACKATHON",
  tentativeDateBanner: "OFFLINE FINALS: 19–20 FEB 2027",
  registrationStatus: "REGISTRATIONS OPENING SOON",
  registrationWindow: "Registrations open in the first week of January 2027.",
  eligibilityBadge: "TEAM SIZE: 2–4 MEMBERS · ROUND 01 FREE",
  organizer: {
    institution: "CMR Institute of Technology",
    institutionShort: "CMRIT",
    institutionNote: "(UGC Autonomous) · Approved by AICTE · Affiliated to JNTUH · NBA & NAAC A+",
    name: "Institute Innovation Council",
    shortName: "IIC",
    handle: "@iic_cmrithyd",
    instagramUrl: "https://www.instagram.com/iic_cmrithyd/",
    linkedinHandle: "iic-cmrit",
    linkedinUrl: "https://www.linkedin.com/in/iic-cmrit",
    youtubeHandle: "@IICCMRIT",
    youtubeUrl: "https://www.youtube.com/@IICCMRIT",
    addressLines: [
      "CMR Institute of Technology",
      "Kandlakoya, Medchal Road",
      "Hyderabad, Telangana 501401",
    ],
    mapEmbedUrl:
      "https://maps.google.com/maps?q=CMR%20Institute%20of%20Technology%20Kandlakoya%20Hyderabad&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },
  dates: {
    displayLabel: "19–20 February 2027",
    startIso: "2027-02-19" as string | null,
    endIso: "2027-02-20" as string | null,
  },
  venue: {
    name: "CMR Institute of Technology, Hyderabad",
    shortName: "CMRIT",
    city: "Hyderabad",
    region: "Telangana",
    country: "IN",
  },
  participation: {
    registrationUrl: null as string | null,
    teamSizeLabel: "2–4 Members",
    teamSizeNote: "Have a larger group? We encourage you to participate by forming two separate teams.",
    round1FeeLabel: "FREE ENTRY",
    round2FeeLabel: "₹650 PER PARTICIPANT",
    feeLabel: "Round 01 Free · Round 02 ₹650 per participant",
  },
  accommodation: {
    headline: "TRAVELLING FROM ANOTHER STATE? WE'VE GOT YOU COVERED.",
    body: "Accommodation facilities will be available for participants travelling from other states.",
    subnote: "Accommodation pricing and booking details will be disclosed soon.",
    badge: "ACCOMMODATION AVAILABLE · PRICE ANNOUNCEMENT COMING SOON.",
  },
  contact: {
    generalEmail: "iiccmrit@cmritonline.ac.in",
    sponsorEmail: "iiccmrit@cmritonline.ac.in",
  },
  marqueeItems: [
    "REGISTRATIONS OPEN IN THE FIRST WEEK OF JANUARY 2027",
    "REGISTRATIONS OPENING SOON",
    "₹45,000 PRIZE POOL (T&C APPLIES)",
    "OPEN INNOVATION · BRING YOUR OWN IDEA",
    "ROUND 01: FREE PPT IDEA SUBMISSION",
    "ROUND 02: 24-HOUR OFFLINE FINALS · ₹650 PER PARTICIPANT",
    "TEAM SIZE: 2–4 MEMBERS",
    "OFFLINE FINALS: 19–20 FEB 2027",
    "CMRIT HYDERABAD — IIC PRESENTS",
    "HACK TILL DAWN",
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
      value: "24-Hour Offline Finals",
      note: "Two-round Hack Till Dawn edition at CMRIT",
    },
    {
      label: "Prize Pool (1.0)",
      value: "₹10,000 Cash Prize",
      note: "GLITCH 2.0: ₹45,000 (T&C applies)",
    },
    {
      label: "Team Size (2.0)",
      value: "2–4 Members",
      note: "Larger groups can form two separate teams",
    },
    {
      label: "Round 01 / 02",
      value: "Free → ₹650 / Person",
      note: "₹650 applies only to shortlisted finalists",
    },
  ],
  archiveRecords: [
    { code: "G1-01", title: "GLITCH 1.0 Kickoff", meta: "20 Feb 2026 · CMRIT Campus", tag: "EDITION 01" },
    { code: "G1-02", title: "Hack Till Dawn Sprint", meta: "24-hour continuous build marathon", tag: "FORMAT" },
    { code: "G1-03", title: "Cash Prize Pool", meta: "₹10,000 winning pool awarded in 1.0", tag: "REWARDS" },
    { code: "G1-04", title: "GlobusIT", meta: "Edition 1.0 event sponsor", tag: "SPONSOR" },
    { code: "G1-05", title: "Western Wings", meta: "Edition 1.0 event sponsor", tag: "SPONSOR" },
    { code: "G1-06", title: "Ivy Overseas", meta: "Edition 1.0 study visa partner", tag: "SPONSOR" },
    { code: "G1-07", title: "IIC CMRIT", meta: "Institute Innovation Council, CMRIT Hyderabad", tag: "ORGANIZER" },
    { code: "G2-00", title: "GLITCH 2.0 Registrations", meta: "First week of January 2027 · Offline finals: 19–20 Feb 2027", tag: "UPCOMING" },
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
    subtitle: "Bring your own AI/ML idea — or contact us for a problem statement.",
    accent: "purple",
    iconKey: "ai",
    status: "DOMAIN 01",
  },
  {
    id: "agentic-ai",
    title: "AGENTIC AI",
    subtitle: "Bring your own autonomous agent idea — or contact us for a problem statement.",
    accent: "green",
    iconKey: "agents",
    status: "DOMAIN 02",
  },
  {
    id: "iot-sustainability",
    title: "IOT & GREEN TECH",
    subtitle: "Bring your own IoT or sustainability idea — or contact us for a problem statement.",
    accent: "tangerine",
    iconKey: "iot",
    status: "DOMAIN 03",
  },
  {
    id: "healthcare",
    title: "HEALTHCARE",
    subtitle: "Bring your own healthtech idea — or contact us for a problem statement.",
    accent: "green",
    iconKey: "health",
    status: "DOMAIN 04",
  },
  {
    id: "fintech-web3",
    title: "FINTECH & WEB3",
    subtitle: "Bring your own fintech or Web3 idea — or contact us for a problem statement.",
    accent: "purple",
    iconKey: "fintech",
    status: "DOMAIN 05",
  },
  {
    id: "open-innovation",
    title: "OPEN INNOVATION",
    subtitle: "Bring your own original idea and submit using our PPT template.",
    accent: "tangerine",
    iconKey: "open",
    status: "BRING YOUR IDEA",
  },
];

export const PRIZE_PODIUM: PrizePodiumItem[] = [
  {
    id: "runner-up-1",
    rankLabel: "1st Runner Up",
    amount: "₹15,000",
    sublabel: "T&C applies",
    tier: "silver",
    heightClass: "md:mt-10",
  },
  {
    id: "winner",
    rankLabel: "Grand Winner",
    amount: "₹20,000",
    sublabel: "T&C applies",
    tier: "gold",
    heightClass: "md:mt-0",
  },
  {
    id: "runner-up-2",
    rankLabel: "2nd Runner Up",
    amount: "₹10,000",
    sublabel: "T&C applies",
    tier: "bronze",
    heightClass: "md:mt-12",
  },
  {
    id: "special-award",
    rankLabel: "Best Fresh Idea",
    amount: "SWAG",
    sublabel: "Perks revealing soon",
    tier: "purple",
    heightClass: "md:mt-14",
  },
];

export const REWARD_CARDS: RewardFlipCard[] = [
  {
    id: "cash-pool",
    brand: "Cash Pool",
    valueLabel: "₹45K",
    detailHeading: "REWARD DETAILS",
    description:
      "₹45,000 total cash prize pool (T&C applies): Winner ₹20,000, 1st Runner Up ₹15,000, and 2nd Runner Up ₹10,000.",
    badgeText: "T&C APPLIES",
    accent: "tangerine",
  },
  {
    id: "cloud-credits",
    brand: "Partner Perks",
    valueLabel: "SOON",
    detailHeading: "SPONSOR DETAILS",
    description:
      "Sponsor-backed credits, tooling licenses, and developer goodies are currently being finalized with Edition 2.0 partners.",
    badgeText: "OPEN FOR SPONSORS",
    accent: "purple",
  },
  {
    id: "certificates",
    brand: "Certificates",
    valueLabel: "ALL",
    detailHeading: "RECOGNITION",
    description:
      "Official participation and winner recognition under the Institute Innovation Council (IIC), CMRIT Hyderabad.",
    badgeText: "IIC CMRIT",
    accent: "green",
  },
  {
    id: "mentor-access",
    brand: "Mentorship",
    valueLabel: "24H",
    detailHeading: "HACKATHON SUPPORT",
    description:
      "Round-the-clock mentor check-ins across the offline 24-hour Hack Till Dawn final round at CMRIT Hyderabad.",
    badgeText: "ON CAMPUS",
    accent: "tangerine",
  },
  {
    id: "swag-kits",
    brand: "Event Swag",
    valueLabel: "TBA",
    detailHeading: "SWAG DETAILS",
    description:
      "Stickers, badges, and GLITCH 2.0 edition collectibles — final kit contents announced with the official brochure.",
    badgeText: "EDITION 02",
    accent: "purple",
  },
];

export const TIMELINE_STATIONS: TimelineStation[] = [
  {
    id: "registration-starts",
    platform: "PLATFORM 01",
    accent: "purple",
    shortBadge: "JAN W1",
    day: "W1",
    month: "JAN",
    year: "2027",
    title: "Registrations Open",
    description:
      "Registrations open in the first week of January 2027. Build your team with 2–4 members (larger groups can form two separate teams).",
    status: "REGISTRATIONS OPENING SOON",
  },
  {
    id: "problem-drop",
    platform: "PLATFORM 02",
    accent: "green",
    shortBadge: "PPT",
    day: "--",
    month: "TBA",
    year: "TBA",
    title: "Open Innovation & PPT Template",
    description:
      "Open Innovation only — bring your own idea using our PPT template. Need a problem statement from our side? Contact us anytime.",
    status: "BRING YOUR IDEA",
  },
  {
    id: "round-1-submission",
    platform: "PLATFORM 03",
    accent: "tangerine",
    shortBadge: "FREE",
    day: "--",
    month: "TBA",
    year: "TBA",
    title: "Round 01 — Idea Submission",
    description:
      "Free entry. Submit your own innovative idea using our provided PowerPoint presentation (PPT) template.",
    status: "FREE ENTRY",
  },
  {
    id: "evaluation-review",
    platform: "PLATFORM 04",
    accent: "purple",
    shortBadge: "EVAL",
    day: "--",
    month: "TBA",
    year: "TBA",
    title: "Evaluation & Review",
    description:
      "Organizers evaluate all PPT submissions. Initial registration does not automatically guarantee final-round participation.",
    status: "PPT EVALUATION",
  },
  {
    id: "shortlist-announcement",
    platform: "PLATFORM 05",
    accent: "green",
    shortBadge: "LIST",
    day: "--",
    month: "TBA",
    year: "TBA",
    title: "Shortlisted Participants",
    description:
      "Selected participants are shortlisted for the final round and notified via official GLITCH 2.0 channels.",
    status: "SHORTLISTING",
    hasBriefDownload: true,
  },
  {
    id: "final-confirmation",
    platform: "PLATFORM 06",
    accent: "tangerine",
    shortBadge: "₹650",
    day: "--",
    month: "TBA",
    year: "TBA",
    title: "Confirm Final Round Spot",
    description:
      "Only shortlisted participants confirm their spot and pay ₹650 per participant (not per team) for the finals.",
    status: "₹650 PER PARTICIPANT",
  },
  {
    id: "round-2-finals",
    platform: "PLATFORM 07",
    accent: "purple",
    shortBadge: "19–20 FEB",
    day: "19–20",
    month: "FEB",
    year: "2027",
    title: "Round 02 — Final 24 Hours",
    description:
      "24-hour offline hackathon at CMR Institute of Technology, Hyderabad. Earn your place. Build your solution. Hack Till Dawn.",
    status: "19–20 FEB 2027",
    isoDate: "2027-02-19",
  },
  {
    id: "final-results",
    platform: "PLATFORM 08",
    accent: "green",
    shortBadge: "FINALE",
    day: "20",
    month: "FEB",
    year: "2027",
    title: "Demos & Closing",
    description:
      "Live demos at CMRIT Hyderabad. Out-of-state accommodation available — pricing announcement coming soon.",
    status: "20 FEB 2027",
    isoDate: "2027-02-20",
  },
];

export const TEAM_MEMBERS: TeamPerson[] = [
  // Organizing Student Crew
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
    department: "Announcing Soon",
    initials: "J1",
    category: "JURY",
  },
  {
    id: "jury-2",
    name: "Alumni Mentors TBA",
    role: "Technical Review",
    department: "Announcing Soon",
    initials: "J2",
    category: "JURY",
  },
];

export const RUNBOOK_STEPS: RunbookStep[] = [
  {
    number: "01",
    title: "Register for GLITCH 2.0",
    description:
      "Registrations open in the first week of January 2027. Build your team with 2–4 members. Have a larger group? We encourage you to participate by forming two separate teams.",
  },
  {
    number: "02",
    title: "Bring Your Own Idea",
    description:
      "GLITCH 2.0 is Open Innovation across AI / ML, Agentic AI, IoT & Green Tech, Healthcare, FinTech & Web3, or any original idea. Need a problem statement from our side? Contact us!",
  },
  {
    number: "03",
    title: "Prepare & Submit Your PPT",
    description:
      "Round 01 — Idea Submission is completely free. We will provide the official PPT template for you to present your innovation and get shortlisted for the finals.",
  },
  {
    number: "04",
    title: "Organizers Evaluate Submissions",
    description:
      "Every submitted PPT is reviewed by organizers. Initial registration does not automatically guarantee final-round participation.",
  },
  {
    number: "05",
    title: "Shortlisted Participants Advance",
    description:
      "Selected participants are shortlisted for Round 02 — the offline 24-hour final hackathon at CMR Institute of Technology, Hyderabad.",
  },
  {
    number: "06",
    title: "Confirm & Pay ₹650 Per Participant",
    description:
      "Shortlisted participants confirm their participation and pay ₹650 per individual participant (not per team) to lock in their final-round seat.",
  },
  {
    number: "07",
    title: "Out-of-State Accommodation",
    description:
      "Travelling from another state? Accommodation facilities will be available. Pricing and booking details will be disclosed soon (not included in ₹650).",
  },
  {
    number: "08",
    title: "Round 02 — The Final 24 Hours",
    description:
      "Earn your place. Build your solution. Hack Till Dawn at CMRIT Hyderabad on 19–20 February 2027.",
  },
];

export const FAQ_ITEMS: FAQEntry[] = [
  {
    number: "01",
    question: "When do registrations open?",
    answer:
      "Registrations are scheduled to open in the first week of January 2027.",
  },
  {
    number: "02",
    question: "Is there a registration fee?",
    answer:
      "The initial idea submission round is free. Shortlisted participants advancing to the final round pay ₹650 per participant.",
  },
  {
    number: "03",
    question: "What is the team size?",
    answer:
      "Each team must consist of 2–4 members. Larger groups are encouraged to participate by forming two separate teams.",
  },
  {
    number: "04",
    question: "What is the first round?",
    answer:
      "Participants submit their own innovative ideas using our provided PowerPoint (PPT) template for evaluation and shortlisting.",
  },
  {
    number: "05",
    question: "Can we bring our own idea?",
    answer:
      "Yes — GLITCH 2.0 is Open Innovation, so every team is encouraged to bring their own original idea.",
  },
  {
    number: "06",
    question: "Will GLITCH provide problem statements?",
    answer:
      "We keep GLITCH 2.0 as Open Innovation where you bring your own idea. If your team needs a problem statement from our side, contact us at iiccmrit@cmritonline.ac.in or DM @iic_cmrithyd and we will share one along with the PPT template to submit.",
  },
  {
    number: "07",
    question: "What happens after idea submission?",
    answer:
      "Ideas are evaluated, and shortlisted participants advance to the final round.",
  },
  {
    number: "08",
    question: "Where will the final round happen?",
    answer:
      "The final round is an offline 24-hour hackathon at CMR Institute of Technology, Hyderabad.",
  },
  {
    number: "09",
    question: "What is the final-round fee?",
    answer:
      "₹650 per participant, applicable only to shortlisted participants participating in the final round.",
  },
  {
    number: "10",
    question: "When is the final round?",
    answer:
      "The 24-hour offline final round takes place on 19–20 February 2027 at CMR Institute of Technology, Hyderabad.",
  },
  {
    number: "11",
    question: "Will accommodation be available?",
    answer:
      "Accommodation will be available for participants travelling from other states. Pricing and booking details will be announced soon.",
  },
];
