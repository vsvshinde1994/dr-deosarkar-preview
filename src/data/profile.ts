export type ThemeId = "champagne" | "forest" | "navy";

export interface ThemeOption {
  id: ThemeId;
  label: string;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface TimelineRole {
  title: string;
  badge?: string;
  employment?: string;
  period: string;
  location?: string;
  skill?: string;
}

export interface StandaloneExperience {
  orgTitle: string;
  subtitle?: string;
  period?: string;
  badge?: string;
  description?: string;
  skill?: string;
  logoType: "crest" | "blue" | "geo";
  logoText?: string;
}

export interface LeadershipCard {
  kicker: string;
  title: string;
  description: string;
}

export interface PatentItem {
  kicker: string;
  title: string;
  description: string;
  tags: string[];
}

export interface BulletHighlight {
  lead: string;
  text: string;
}

export const THEMES: ThemeOption[] = [
  { id: "champagne", label: "1. Charcoal & Warm Champagne" },
  { id: "forest", label: "2. Ivory & Deep Forest Green" },
  { id: "navy", label: "3. Midnight Navy & Slate Silver" },
];

export const PROFILE = {
  monogram: "SD",
  name: "Dr. S B Deosarkar",
  eyebrow: "Dr. BATU Lonere · Director – IR, PCU Pune",
  subtitle: "Professor of Electronics & Telecommunication Engineering",
  bio: "Ph.D. in Microwave Communication Engineering (SAMEER, IIT Bombay). Over three decades of academic leadership across Dr. BATU Lonere, VPCOE Baramati, World Bank TEQIP initiatives, and global university partnerships across the USA, UK, Canada, and Europe.",
  email: "sbdeosarkar@dbatu.ac.in",
  phone: "+91-9423140516",
  address:
    "Dr. Babasaheb Ambedkar Technological University, Lonere, Dist. Raigad, Maharashtra – 402103",
};

export const STATS: StatItem[] = [
  { value: "150+", label: "Papers & 12 Chapters" },
  { value: "16 Ph.D.", label: "Scholars · 60+ PG" },
  { value: "₹70 Cr+", label: "TEQIP & Grants Led" },
  { value: "03", label: "Patents (2 Intl. '24)" },
];

export const GROUPED_EXPERIENCE = {
  logoText: "DB",
  organization: "Dr. Babasaheb Ambedkar Technological University",
  duration: "37 yrs",
  roles: [
    {
      title: "Professor",
      badge: "Present",
      employment: "Full-time",
      period: "Aug 2008 – Present · 18 yrs 5 mos",
      location: "Raigad, Maharashtra, India",
      skill: "University Teaching",
    },
    {
      title: "Professor and Head",
      period: "Aug 2008 – May 2010 · 1 yr 10 mos",
      location: "Maharashtra state India",
      skill: "University Teaching",
    },
    {
      title: "Asst. Professor and HoD, E&TC",
      period: "Aug 1995 – Jul 2008 · 13 yrs",
    },
    {
      title: "Controller of Examinations",
      employment: "Full-time",
      period: "Jan 1990 – Jan 2008 · 18 yrs 1 mo",
      skill: "University Teaching",
    },
  ] satisfies TimelineRole[],
};

export const OTHER_EXPERIENCES: StandaloneExperience[] = [
  {
    orgTitle: "Director – International Relations",
    subtitle: "Pimpri Chinchwad University (PCU), Pune",
    badge: "Oct 2026",
    description:
      "Leading global university partnerships, student/faculty exchange programs, and collaborative research initiatives.",
    logoType: "crest",
    logoText: "PCU",
  },
  {
    orgTitle: "Principal, Pune University 2010–2015",
    subtitle: "Principal Pune University",
    period: "May 2010 – May 2015 · 5 yrs 1 mo",
    description:
      "Professor of Electronics and Telecommunication Engineering at Dr. BATU, Lonere, Raigad.",
    skill: "University Teaching",
    logoType: "blue",
    logoText: "Principal",
  },
  {
    orgTitle: "Department of Electronics & Telecommunication",
    subtitle: "DR. B A T University, Lonere",
    logoType: "geo",
  },
  {
    orgTitle: "Principal, VPCOE, Pune University",
    subtitle: "VPCOE Baramati",
    period: "May 2010 – May 2015 · 5 yrs 1 mo",
    logoType: "geo",
  },
];

export const LEADERSHIP_CARDS: LeadershipCard[] = [
  {
    kicker: "Oct 2026",
    title: "Director – International Relations",
    description:
      "PCU, Pune — Leading global university partnerships, student/faculty exchange programs, and collaborative research initiatives.",
  },
  {
    kicker: "1995 – 2024",
    title: "Dean, Registrar & Controller of Examinations",
    description:
      "Dr. BATU Lonere — Also served as Head of Department (ENTC, 1992–2007) and Institute World Bank Project Director (2021–2024).",
  },
  {
    kicker: "2010 – 2015",
    title: "Principal, VPCOE Baramati",
    description:
      "Savitribai Phule Pune University — Instituted Energy Engineering PG Program under the Obama-Singh Knowledge Initiative with NC State University (USA).",
  },
];

export const PATENTS: PatentItem[] = [
  {
    kicker: "Intl. Patent · Oct 2024",
    title: "Beam Steering-Switching Array (5G S-Band)",
    description:
      "Planar four-element antenna array granted under the Republic of South Africa Patents Act, 1978.",
    tags: ["5G S-Band", "Antenna Array"],
  },
  {
    kicker: "Intl. Patent · Apr 2024",
    title: "Frequency Reconfigurable Antenna",
    description:
      "Fractal-shaped EBG structure published internationally via Sibanda & Zantwijk, South Africa.",
    tags: ["EBG Structure", "Microwave"],
  },
  {
    kicker: "Scopus Patent · 2020",
    title: "Alcoholism Level Detection Method",
    description:
      "Diagnostic detection method designed for rehabilitation centres, published by Springer, Cham.",
    tags: ["Springer", "Healthcare"],
  },
];

export const GRANTS: BulletHighlight[] = [
  {
    lead: "₹54 Crore",
    text: "TEQIP World Bank Mentorship Team Leader (AKTU Lucknow, UTU Dehradun, HPTU Hamirpur)",
  },
  {
    lead: "₹12 Crore",
    text: "Institute Project Director, TEQIP III World Bank Project",
  },
  {
    lead: "₹4 Crore",
    text: "10 completed projects (MODROB, UGC, AICTE, State Govt.)",
  },
  {
    lead: "₹60 Lakh / ₹40 Lakh",
    text: "TI (USA) & Michigan Tech Vibration Lab · Biomedical Lab",
  },
];

export const AWARDS: BulletHighlight[] = [
  {
    lead: "LEAP Selectee (2020)",
    text: "Cambridge University (UK) & Delhi University",
  },
  {
    lead: "Lifetime Achievement (2021)",
    text: "COE Roorkee",
  },
  {
    lead: "Excellence in Education",
    text: "Indo-US Foundation, New York",
  },
  {
    lead: "QEEE Best Centre (2013)",
    text: "IIT Chennai & NMCET New Delhi",
  },
];
