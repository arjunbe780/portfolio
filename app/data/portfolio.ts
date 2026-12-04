export type MockupKind =
  | "revrex"
  | "kiddebudde"
  | "vitaraka"
  | "adsum"
  | "cricket";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  company: string;
  category: string;
  outcome: string;
  problem: string;
  roleSummary: string;
  impact: string;
  stack: string[];
  platforms: string[];
  contributions: string[];
  mockup: MockupKind;
  featured?: boolean;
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
  name: "Arjunan E",
  title: "Frontend & React Native Developer",
  stackHeadline: "React.js • React Native • Angular • TypeScript",
  heroValueProp:
    "I build fast, accessible FinTech web platforms and cross-platform React Native apps—bridging clean UI architecture with Node.js, Python, and Laravel REST APIs.",
  location: "Chennai, India",
  workModes: "Open to Chennai, Coimbatore & Remote",
  email: "arjunbe619@gmail.com",
  phone: "+91-7845768504",
  phoneHref: "tel:+917845768504",
  linkedin: "https://www.linkedin.com/in/arjunan-e-364ba4325",
  github: "https://github.com/arjunbe780",
  experienceYears: "4.5+ Yrs",
  bioShort:
    "Frontend & Cross-Platform Mobile Developer with 4.5+ years of software engineering experience shipping production web and mobile apps across FinTech, Field-Service, Consumer Platforms, and Sports Tech.",
  nowRole: "Software Engineer at Datacaliper Pvt Ltd",
  nowDetail:
    "Building modular React.js ledger workflows and debugging Python REST APIs for REVREX.",
  targetRoles: [
    "Frontend Developer (React.js / Angular)",
    "React Native Developer",
    "Frontend-Heavy Full-Stack",
  ],
};

export const MARQUEE_STACK = [
  "React.js",
  "React Native",
  "Angular",
  "TypeScript",
  "Redux",
  "JavaScript (ES6+)",
  "Node.js",
  "Python",
  "Laravel",
  "MySQL",
  "MongoDB",
  "Razorpay",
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
    mockup: "cricket",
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

export const CAREER_TRANSITION = {
  period: "May 2021 – Jan 2022",
  label: "Transition to Software Engineering",
  note: "Focused full-time on frontend & cross-platform mobile engineering (React.js, React Native, Angular, JavaScript/TypeScript) ahead of joining Approlabs.",
};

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
