export type MockupKind =
  | "revrex"
  | "kiddebudde"
  | "vitaraka"
  | "adsum"
  | "cricket";

export type DoorSlug =
  | "fintech-web"
  | "mobile-systems"
  | "apis-payments"
  | "ui-delivery";

export interface DoorCategory {
  id: DoorSlug;
  index: number;
  plateLines: [string, string];
  title: string;
  tagline: string;
  bullets: string[];
  route: string;
  doorColorLight: string;
  doorColorDark: string;
  glowRgb: string;
  heroDescription: string;
  introLabel: string;
  curtainBg: string;
  curtainFg: string;
  dir: -1 | 1;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  company: string;
  category: string;
  doorCategories: DoorSlug[];
  deviceKind: "desktop" | "phone";
  accent: string;
  eyebrow: string;
  outcome: string;
  problem: string;
  roleSummary: string;
  impact: string;
  stack: string[];
  platforms: string[];
  contributions: string[];
  previewHeadline: string;
  previewSub: string;
  previewLines: string[];
  mockup: MockupKind;
  featured?: boolean;
}

export interface StoryChapter {
  id: string;
  year: string;
  when: string;
  title: string;
  organization: string;
  bullets: string[];
  accentColorsLight: [string, string];
  accentColorsDark: [string, string];
}

export type ProficiencyLevel = "Daily" | "Comfortable" | "Familiar";

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: {
    name: string;
    level: ProficiencyLevel;
  }[];
}

export interface ExperienceItem {
  id: string;
  monogram: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
  tags: string[];
}

export const PORTFOLIO_PROFILE = {
  firstName: "Arjunan",
  name: "Arjunan E",
  shortFooterName: "Arjunan",
  title: "Frontend & React Native Developer",
  roleLabel: "Software Engineer · Datacaliper Pvt Ltd",
  greetingLine: "Arjunan E.",
  subGreeting: "Engineering",
  stackHeadline: "React.js • React Native • Angular • TypeScript",
  heroValueProp:
    "4.5+ years shipping FinTech general ledgers, Razorpay payment systems, and live field-service mobile suites—connecting modular React & Angular UIs with Python, Node.js, and Laravel APIs.",
  availabilityHero: "7 SHIPPED PRODUCTS · 4.5+ YEARS",
  availabilityFooter: "Open to new roles & builds",
  remoteStatus: "Chennai, India • Open to Coimbatore & Remote",
  location: "Chennai, India",
  workModes: "Open to Chennai, Coimbatore & Remote",
  timezone: "Asia/Kolkata",
  email: "arjunbe619@gmail.com",
  phone: "+91-7845768504",
  phoneHref: "tel:+917845768504",
  replySla: "< 5 hours",
  linkedin: "https://www.linkedin.com/in/arjunan-e-364ba4325",
  github: "https://github.com/arjunbe780",
  experienceYears: "4.5+ Yrs",
  bioShort:
    "Frontend & Cross-Platform Mobile Developer with 4.5+ years of software engineering experience shipping production web and mobile apps across FinTech, Field-Service, Consumer Platforms, and Sports Tech.",
  nowRole: "Software Engineer at Datacaliper Pvt Ltd",
  nowDetail:
    "Building modular React.js ledger workflows and debugging Python REST APIs for REVREX.",
  skillsCalendar: [
    "Web Platforms",
    "Mobile Suites",
    "Ledger Systems",
    "Payment Flows",
    "UI Architecture",
  ],
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/arjunan-e-364ba4325",
      handle: "/in/arjunan-e-364ba4325",
    },
    {
      label: "GitHub",
      href: "https://github.com/arjunbe780",
      handle: "@arjunbe780",
    },
  ],
  abilityCard: {
    stats: [
      { label: "React.js & TypeScript", dots: 10, score: 95 },
      { label: "React Native (iOS/Android)", dots: 9, score: 93 },
      { label: "Angular & Redux", dots: 9, score: 90 },
      { label: "REST APIs & Razorpay", dots: 9, score: 90 },
    ],
    based: "Chennai, IN",
    works: "4.5+ Yrs Exp",
    replies: "< 5 hours",
    backHeadline: "Software Engineer · Datacaliper Pvt Ltd",
    backSummary:
      "Frontend & Mobile Engineer at Datacaliper Pvt Ltd, formerly at Dynascope Technologies and Approlabs Private Limited. B.E. Engineer with 7 shipped production apps across FinTech, Field-Service, Consumer, and Sports Tech.",
    backTools: [
      "React.js",
      "React Native",
      "Angular",
      "TypeScript",
      "Node.js",
      "Python",
      "Razorpay",
    ],
  },
  targetRoles: [
    "Frontend Developer (React.js / Angular)",
    "React Native Developer",
    "Frontend-Heavy Full-Stack",
  ],
};

export const DOOR_CATEGORIES: DoorCategory[] = [
  {
    id: "fintech-web",
    index: 0,
    plateLines: ["FINTECH &", "WEB APPS"],
    title: "Frontend & FinTech",
    tagline: "React.js, TypeScript, Angular & Ledger UI",
    bullets: [
      "Modular React.js & TypeScript enterprise screens",
      "General-ledger & complex financial reporting UI",
      "Angular real-time cricket scoring & admin portals",
      "Redux state architecture & clean component APIs",
      "WCAG AA accessibility & cross-browser reliability",
    ],
    route: "/work/fintech-web",
    doorColorLight: "#1E3A5F",
    doorColorDark: "#162C49",
    glowRgb: "191, 219, 254",
    heroDescription:
      "Enterprise accounting platforms and high-precision web applications built with React.js, TypeScript, and Angular.",
    introLabel: "Frontend & FinTech",
    curtainBg: "#1E3A5F",
    curtainFg: "#F1F5F9",
    dir: -1,
  },
  {
    id: "mobile-systems",
    index: 1,
    plateLines: ["MOBILE", "SYSTEMS"],
    title: "Cross-Platform Mobile",
    tagline: "React Native Android & iOS production apps",
    bullets: [
      "End-to-end Android & iOS delivery in React Native",
      "Live field-technician tracking & dispatch flows",
      "Automated digital invoice generation on device",
      "Dual-sided consumer & vendor mobile apps",
      "Smooth offline-resilient state synchronization",
    ],
    route: "/work/mobile-systems",
    doorColorLight: "#134E4A",
    doorColorDark: "#0F3D3A",
    glowRgb: "167, 243, 208",
    heroDescription:
      "Production React Native suites powering logistics fleets, field-service technicians, and consumer ecosystems on Android & iOS.",
    introLabel: "Cross-Platform Mobile",
    curtainBg: "#134E4A",
    curtainFg: "#F1F5F9",
    dir: 1,
  },
  {
    id: "apis-payments",
    index: 2,
    plateLines: ["APIS &", "PAYMENTS"],
    title: "APIs & Integrations",
    tagline: "Node.js, Python, Laravel & Razorpay Checkout",
    bullets: [
      "Razorpay checkout, subscriptions & status verification",
      "Python REST API debugging for financial accuracy",
      "Node.js, MongoDB & MySQL service integration",
      "Laravel REST API syncing for dispatch schedules",
      "End-to-end payload tracing & edge-case resolution",
    ],
    route: "/work/apis-payments",
    doorColorLight: "#1F4D36",
    doorColorDark: "#173B29",
    glowRgb: "187, 247, 208",
    heroDescription:
      "Bridging frontend craft with backend reliability—integrating and debugging Python, Node.js, Laravel REST APIs, and Razorpay payment gateways.",
    introLabel: "APIs & Integrations",
    curtainBg: "#1F4D36",
    curtainFg: "#F1F5F9",
    dir: -1,
  },
  {
    id: "ui-delivery",
    index: 3,
    plateLines: ["UI CRAFT &", "DELIVERY"],
    title: "Architecture & Delivery",
    tagline: "7 shipped apps across 4 industries in 4.5+ yrs",
    bullets: [
      "Component-driven architecture & design tokens",
      "Performance tuning & responsive mobile-first layouts",
      "Agile / Scrum sprint delivery with Git & Jira",
      "AI-assisted debugging & rapid root-cause fixes",
      "End-to-end ownership from UI to API contract",
    ],
    route: "/work/ui-delivery",
    doorColorLight: "#312E81",
    doorColorDark: "#252263",
    glowRgb: "199, 210, 254",
    heroDescription:
      "Clean, maintainable engineering systems across FinTech, Field-Service, Consumer Platforms, and Sports Tech.",
    introLabel: "Architecture & Delivery",
    curtainBg: "#312E81",
    curtainFg: "#F1F5F9",
    dir: 1,
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "revrex",
    title: "REVREX",
    subtitle: "Enterprise Accounting & General Ledger Platform",
    year: "2026 – Present",
    role: "Software Engineer",
    company: "Datacaliper Pvt Ltd",
    category: "FinTech & Accounting",
    doorCategories: ["fintech-web", "apis-payments", "ui-delivery"],
    deviceKind: "desktop",
    accent: "#22304A",
    eyebrow: "FINTECH · DATACALIPER PVT LTD",
    outcome:
      "Modular React.js ledger & reporting workflows with reliable Python REST API validation.",
    problem:
      "Enterprise accounting teams needed fast, modular screens for complex general-ledger entries and multi-step financial reports without payload mismatches.",
    roleSummary:
      "Frontend Software Engineer collaborating with Python backend engineers in Agile/Scrum sprints.",
    impact:
      "Improved financial workflow accuracy and eliminated payload edge-case discrepancies across core reporting screens.",
    stack: ["React.js", "TypeScript", "Python", "REST APIs", "Git", "Jira"],
    platforms: ["Web Platform"],
    contributions: [
      "Architected reusable React.js & TypeScript modules for enterprise general-ledger and financial reporting screens.",
      "Integrated complex financial workflows with Python backend REST APIs, debugging payload and data-flow edge cases to protect transaction accuracy.",
    ],
    previewHeadline: "General Ledger & Financial Reporting",
    previewSub: "React.js, TypeScript & Python REST APIs",
    previewLines: ["Ledger", "Trial Balance", "Reports"],
    mockup: "revrex",
    featured: true,
  },
  {
    id: "kiddebudde",
    title: "KiddeBudde & KiddeBudde Partner",
    subtitle: "Dual-Sided Parenting Ecosystem",
    year: "Approlabs",
    role: "Software Engineer",
    company: "Approlabs Pvt Ltd",
    category: "Consumer & Payments",
    doorCategories: ["mobile-systems", "apis-payments"],
    deviceKind: "phone",
    accent: "#4A3540",
    eyebrow: "CONSUMER ECOSYSTEM · RAZORPAY",
    outcome:
      "Cross-platform consumer mobile app & partner web portal with end-to-end Razorpay checkout.",
    problem:
      "Parents and service vendors needed a synchronized mobile and web platform supporting bookings, subscriptions, and verified online payments.",
    roleSummary:
      "Built both consumer mobile workflows and partner portal interfaces alongside Node.js/MongoDB integration.",
    impact:
      "Enabled reliable in-app bookings, subscription billing, and real-time partner-to-consumer status sync.",
    stack: ["React Native", "React.js", "Node.js", "MongoDB", "Razorpay"],
    platforms: ["Android & iOS", "Web Portal"],
    contributions: [
      "Built the consumer mobile app in React Native and partner management interfaces in React.js.",
      "Integrated the Razorpay payment gateway for secure in-app bookings, subscriptions, and payment tracking.",
      "Collaborated on Node.js and MongoDB REST APIs to keep partner and end-user data synchronized.",
    ],
    previewHeadline: "Bookings & Partner Sync",
    previewSub: "React Native, React.js & Razorpay",
    previewLines: ["Consumer App", "Partner Portal", "Razorpay"],
    mockup: "kiddebudde",
  },
  {
    id: "vitaraka-ats",
    title: "Vitaraka & ATS",
    subtitle: "Field Service & Supply Chain Mobile Suite",
    year: "Approlabs",
    role: "Software Engineer",
    company: "Approlabs Pvt Ltd",
    category: "Field-Service & Logistics",
    doorCategories: ["mobile-systems", "ui-delivery"],
    deviceKind: "phone",
    accent: "#784A32",
    eyebrow: "FIELD LOGISTICS · REACT NATIVE",
    outcome:
      "Live technician tracking, delivery scheduling, and automated digital invoicing on Android & iOS.",
    problem:
      "Gas distribution and field-service crews relied on manual handoffs for stock counts, technician dispatch, and customer billing.",
    roleSummary:
      "Mobile application engineer delivering real-time React Native workflows connected to Node.js & MySQL.",
    impact:
      "Digitized field inventory, live engineer tracking, and instant invoice generation inside the mobile suite.",
    stack: ["React Native", "Node.js", "MySQL", "REST APIs"],
    platforms: ["Android & iOS"],
    contributions: [
      "Shipped production React Native workflows for gas distribution inventory (Vitaraka) and service request execution (ATS).",
      "Built live engineer/field-staff tracking and automated digital invoice generation directly inside the mobile apps.",
    ],
    previewHeadline: "Live Field Tracking & Invoicing",
    previewSub: "React Native, Node.js & MySQL",
    previewLines: ["Inventory", "Live GPS", "Digital Invoice"],
    mockup: "vitaraka",
  },
  {
    id: "adsum",
    title: "Adsum",
    subtitle: "Cross-Platform Field Service Management",
    year: "2025 – 2026",
    role: "React Native Developer",
    company: "Dynascope Technologies",
    category: "Field Operations",
    doorCategories: ["mobile-systems", "apis-payments"],
    deviceKind: "phone",
    accent: "#7A8670",
    eyebrow: "DISPATCH & MOBILE · DYNASCOPE",
    outcome:
      "Real-time technician dispatch & job-status sync across React Native mobile and React.js web.",
    problem:
      "Dispatch teams and on-site technicians needed unified visibility into job schedules, status updates, and completed service logs.",
    roleSummary:
      "Owned core mobile workflows in React Native and companion web dashboard views with Laravel REST APIs.",
    impact:
      "Kept dispatchers and field technicians continuously synchronized across mobile and web.",
    stack: ["React Native", "React.js", "Laravel", "REST APIs"],
    platforms: ["Android & iOS", "Web Dashboard"],
    contributions: [
      "Developed and maintained core technician mobile workflows in React Native and dashboard views in React.js.",
      "Integrated Laravel backend REST APIs to synchronize job statuses, technician schedules, and service logs.",
    ],
    previewHeadline: "Dispatch & Technician Sync",
    previewSub: "React Native, React.js & Laravel",
    previewLines: ["Dispatch", "Job Logs", "Status Sync"],
    mockup: "adsum",
  },
  {
    id: "22-yards",
    title: "22 Yards",
    subtitle: "Live Cricket Scoring & Tournament Admin",
    year: "Approlabs",
    role: "Software Engineer",
    company: "Approlabs Pvt Ltd",
    category: "Sports Tech",
    doorCategories: ["fintech-web", "apis-payments", "ui-delivery"],
    deviceKind: "desktop",
    accent: "#6B5C5C",
    eyebrow: "SPORTS TECH · ANGULAR PLATFORM",
    outcome:
      "Real-time cricket match scoring and tournament organizer dashboard built in Angular.",
    problem:
      "Local tournament organizers needed a responsive web platform for live match scoring, team administration, and online entry payments.",
    roleSummary:
      "Frontend Engineer building Angular scoring UIs, organizer dashboards, and Node.js/MySQL integrations.",
    impact:
      "Streamlined live match updates, tournament administration, and online payment collection.",
    stack: ["Angular", "Node.js", "MySQL", "Payment Gateway"],
    platforms: ["Web Platform"],
    contributions: [
      "Built real-time cricket scoring interfaces and tournament organizer admin dashboards using Angular.",
      "Integrated online payment workflows and RESTful Node.js / MySQL backend services.",
    ],
    previewHeadline: "Live Scoring & Organizer Admin",
    previewSub: "Angular, Node.js & MySQL",
    previewLines: ["Live Score", "Tournaments", "Payments"],
    mockup: "cricket",
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: "ch-1",
    year: "2026",
    when: "JUN 2026 — PRESENT · CHENNAI",
    title: "Software Engineer",
    organization: "Datacaliper Pvt Ltd · Enterprise FinTech",
    bullets: [
      "Architecting reusable React.js & TypeScript modules for REVREX general-ledger and financial reporting workflows.",
      "Integrating and debugging Python backend REST API payloads to keep financial data flows accurate and reliable.",
      "Collaborating in Agile/Scrum sprints using Git and Jira.",
    ],
    accentColorsLight: ["226,122,58", "92,132,202"],
    accentColorsDark: ["164,85,44", "60,82,120"],
  },
  {
    id: "ch-2",
    year: "2025",
    when: "NOV 2025 — MAY 2026 · CHENNAI",
    title: "React Native Developer",
    organization: "Dynascope Technologies · Field Service",
    bullets: [
      "Owned core React Native technician workflows and companion React.js dispatch dashboard views for Adsum.",
      "Integrated Laravel REST APIs to synchronize job assignments, technician schedules, and field service logs.",
    ],
    accentColorsLight: ["226,122,58", "206,138,150"],
    accentColorsDark: ["164,85,44", "196,176,176"],
  },
  {
    id: "ch-3",
    year: "2022",
    when: "FEB 2022 — NOV 2025 · 3 YRS 10 MOS · CHENNAI",
    title: "Software Engineer",
    organization: "Approlabs Private Limited · Web & Mobile Studio",
    bullets: [
      "Architected and shipped 5 production apps (KiddeBudde, KiddeBudde Partner, Vitaraka, ATS, 22 Yards) across React Native, React.js, and Angular.",
      "Integrated Razorpay payment gateways, built live engineer tracking and automated digital invoicing, and debugged Node.js, MySQL & MongoDB APIs.",
    ],
    accentColorsLight: ["132,174,104", "92,132,202"],
    accentColorsDark: ["122,134,112", "60,82,120"],
  },
  {
    id: "ch-4",
    year: "2021",
    when: "MAY 2021 — JAN 2022 · CAREER PIVOT",
    title: "Transition to Software Engineering",
    organization: "Full-Time Frontend & Mobile Specialization",
    bullets: [
      "Dedicated intensive full-time transition into JavaScript (ES6+), TypeScript, React.js, React Native, Angular, and REST API architectures.",
      "Built foundational full-stack workflows ahead of joining Approlabs in February 2022.",
    ],
    accentColorsLight: ["196,154,92", "132,174,104"],
    accentColorsDark: ["156,118,64", "92,124,78"],
  },
  {
    id: "ch-5",
    year: "2016",
    when: "DEC 2016 — APR 2021 & B.E. (2012 – 2016)",
    title: "Earlier Engineering & B.E. (EEE)",
    organization:
      "Avalon Technologies · Alectrona Energy · Shri Andal Alagar College of Engineering",
    bullets: [
      "Junior Engineer Trainee at Avalon Technologies (Mar 2018 – Apr 2021) and Graduate Engineer Trainee at Alectrona Energy (Dec 2016 – Feb 2018) in Chennai.",
      "B.E. in Electrical and Electronics Engineering (Sep 2012 – May 2016) — establishing disciplined systems thinking, debugging rigor, and team collaboration.",
    ],
    accentColorsLight: ["178,106,148", "226,122,58"],
    accentColorsDark: ["74,53,64", "164,85,44"],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "frontend",
    title: "Frontend Engineering",
    subtitle: "Component architecture, state & responsive interfaces",
    skills: [
      { name: "React.js", level: "Daily" },
      { name: "TypeScript", level: "Daily" },
      { name: "JavaScript (ES6+)", level: "Daily" },
      { name: "Redux", level: "Daily" },
      { name: "Angular", level: "Comfortable" },
      { name: "HTML5 & CSS3", level: "Daily" },
    ],
  },
  {
    id: "mobile",
    title: "Cross-Platform Mobile",
    subtitle: "Android & iOS production delivery",
    skills: [
      { name: "React Native", level: "Daily" },
      { name: "Android & iOS Builds", level: "Daily" },
      { name: "Live Field Tracking UI", level: "Comfortable" },
      { name: "Performance Optimization", level: "Comfortable" },
    ],
  },
  {
    id: "backend",
    title: "Backend & Integrations",
    subtitle: "API debugging, data sync & payments",
    skills: [
      { name: "RESTful APIs", level: "Daily" },
      { name: "Node.js", level: "Comfortable" },
      { name: "Python", level: "Comfortable" },
      { name: "Laravel (PHP)", level: "Familiar" },
      { name: "Razorpay Payment Gateway", level: "Comfortable" },
    ],
  },
  {
    id: "data-tools",
    title: "Databases & Workflow",
    subtitle: "Storage, version control & agile delivery",
    skills: [
      { name: "MySQL", level: "Comfortable" },
      { name: "MongoDB", level: "Comfortable" },
      { name: "Git, GitHub & Bitbucket", level: "Daily" },
      { name: "Jira, Agile & Scrum", level: "Daily" },
      { name: "AI-Assisted Workflows", level: "Daily" },
    ],
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "datacaliper",
    monogram: "DC",
    role: "Software Engineer",
    company: "Datacaliper Pvt Ltd",
    location: "Chennai",
    period: "June 2026 – Present",
    current: true,
    summary:
      "Developing React.js & TypeScript accounting modules and integrating Python REST APIs for REVREX.",
    highlights: [
      "Architecting reusable React.js front-end modules for REVREX general-ledger and financial reporting workflows.",
      "Integrating and debugging Python backend REST API payloads to keep financial data flows accurate and reliable.",
      "Collaborating in Agile/Scrum sprints with Git and Jira.",
    ],
    tags: ["React.js", "TypeScript", "Python REST APIs", "Git", "Jira"],
  },
  {
    id: "dynascope",
    monogram: "DS",
    role: "React Native Developer",
    company: "Dynascope Technologies",
    location: "Chennai",
    period: "November 2025 – May 2026",
    summary:
      "Built and maintained cross-platform mobile and web features for Adsum using React Native, React.js, and Laravel.",
    highlights: [
      "Owned core React Native technician workflows and companion React.js dispatch dashboard views for Adsum.",
      "Integrated Laravel REST APIs to synchronize job assignments, technician schedules, and field service logs.",
    ],
    tags: ["React Native", "React.js", "Laravel REST APIs"],
  },
  {
    id: "approlabs",
    monogram: "AL",
    role: "Software Engineer",
    company: "Approlabs Private Limited",
    location: "Chennai",
    period: "February 2022 – November 2025",
    summary:
      "Architected and delivered 5 production web and mobile apps across React Native, React.js, and Angular.",
    highlights: [
      "Delivered KiddeBudde & KiddeBudde Partner (React Native, React.js, Node.js, MongoDB) with full Razorpay payment integration.",
      "Built Vitaraka (gas distribution) and ATS (field-service) React Native apps featuring live engineer tracking and automated digital invoicing.",
      "Engineered the 22 Yards live cricket scoring and tournament admin portal in Angular with Node.js/MySQL APIs and online payments.",
      "Troubleshot Node.js, MySQL, and MongoDB APIs using AI-assisted development workflows.",
    ],
    tags: [
      "React Native",
      "React.js",
      "Angular",
      "Razorpay",
      "Node.js",
      "MySQL",
      "MongoDB",
    ],
  },
];

export const EARLIER_EXPERIENCE = [
  {
    role: "Junior Engineer Trainee",
    company: "Avalon Technologies Private Limited",
    location: "Chennai",
    period: "Mar 2018 – Apr 2021",
  },
  {
    role: "Graduate Engineer Trainee",
    company: "Alectrona Energy Private Limited",
    location: "Chennai",
    period: "Dec 2016 – Feb 2018",
  },
];

export const EDUCATION_DATA = {
  degree: "Bachelor of Engineering (B.E.), Electrical and Electronics Engineering",
  institution: "Shri Andal Alagar College of Engineering",
  period: "Sep 2012 – May 2016",
  languages: [
    { name: "English", level: "Full Professional Proficiency" },
    { name: "Tamil", level: "Native / Bilingual Proficiency" },
  ],
};

export const HIRE_SERVICES = [
  "Full-Time Frontend / React Native Role",
  "React.js / TypeScript Web App",
  "React Native Mobile App (iOS & Android)",
  "Angular Dashboard / Portal",
  "API Integration & Razorpay Checkout",
  "I have a quick question",
] as const;

export const HIRE_BUDGETS = {
  INR: {
    min: "₹40k",
    tiers: ["Full-Time Role / CTC Discussion", "₹40k – ₹1.5L", "₹1.5L – ₹4L", "₹4L+"],
  },
  USD: {
    min: "$1,500",
    tiers: ["Full-Time Remote Role", "$1,500 – $4,000", "$4,000 – $10,000", "$10,000+"],
  },
} as const;

export const HIRE_TIMELINES = [
  "Immediately / Notice Period",
  "Within 2–4 weeks",
  "1–2 months out",
  "Flexible / Exploring",
] as const;

export const HIRE_CLIENT_TYPES = [
  "Product Engineering Team / Recruiter",
  "Startup / Founder",
  "Agency / Technical Partner",
  "Direct Client",
] as const;
