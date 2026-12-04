export interface ProjectItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  role: string;
  company: string;
  domain: string;
  stack: string[];
  overview: string;
  contributions: string[];
  accent: "cyan" | "violet" | "emerald" | "amber" | "sky";
  platforms: string[];
}

export interface TechModule {
  id: "frontend" | "backend" | "workflow";
  code: string;
  title: string;
  subtitle: string;
  groups: {
    label: string;
    items: string[];
  }[];
}

export interface ExperienceItem {
  id: string;
  code: string;
  role: string;
  company: string;
  location: string;
  period: string;
  current?: boolean;
  highlights: string[];
  tags: string[];
}

export const PORTFOLIO_PROFILE = {
  name: "Arjunan E",
  callsign: "ARJUNAN.E // SYS.FE_MOBILE",
  title: "Frontend & Mobile Developer",
  stackHeadline: "React.js • React Native • Angular • TypeScript",
  location: "Chennai, India",
  availabilityLocations: ["Chennai", "Coimbatore", "Remote"],
  email: "arjunbe619@gmail.com",
  phone: "+91-7845768504",
  phoneHref: "tel:+917845768504",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
  experienceYears: "4+ Years",
  summaryPrimary:
    "Frontend & Cross-Platform Mobile Developer with 4+ years of software engineering experience building and shipping production web and mobile applications. I specialize in architecting clean, modular interfaces with React.js, React Native, Angular, and TypeScript, and bridging the gap between frontend and backend by integrating and debugging Node.js, Python, and Laravel REST APIs.",
  summarySecondary:
    "Over the past four years, I have delivered end-to-end applications across FinTech & Accounting, Field-Service & Logistics, Consumer Platforms, and Sports Tech — including Razorpay payment gateway integrations, real-time field technician tracking, and automated invoicing workflows.",
  targetRoles: [
    "Frontend Developer (React.js / Angular)",
    "React Native Developer",
    "Frontend-Heavy Full-Stack",
  ],
};

export const TELEMETRY_STATS = [
  {
    code: "EXP_LVL",
    value: "4+ YRS",
    label: "Production Engineering",
  },
  {
    code: "DEPLOYED",
    value: "5+ APPS",
    label: "Web & Mobile Suites",
  },
  {
    code: "DOMAINS",
    value: "4 SECTORS",
    label: "FinTech • Field • Consumer • Sports",
  },
  {
    code: "BRIDGE",
    value: "FE ↔ API",
    label: "Node.js • Python • Laravel",
  },
];

export const CORE_DOMAINS = [
  {
    code: "SECTOR_01",
    title: "FinTech & Accounting",
    description:
      "Enterprise general ledger workflows, high-accuracy financial payload integration, and automated invoicing systems.",
  },
  {
    code: "SECTOR_02",
    title: "Field-Service & Logistics",
    description:
      "Real-time technician & engineer tracking, dispatch sync, inventory flows, and delivery scheduling on mobile.",
  },
  {
    code: "SECTOR_03",
    title: "Consumer Platforms",
    description:
      "Dual-sided consumer and vendor apps with Razorpay payment gateways, subscriptions, and seamless data sync.",
  },
  {
    code: "SECTOR_04",
    title: "Sports Tech",
    description:
      "Live cricket match scoring interfaces, tournament administration dashboards, and online payment workflows.",
  },
];

export const TECH_MODULES: TechModule[] = [
  {
    id: "frontend",
    code: "MOD // 01",
    title: "Frontend & Mobile",
    subtitle: "Primary UI architecture & cross-platform engineering",
    groups: [
      {
        label: "Frameworks & Libraries",
        items: ["React.js", "React Native", "Angular", "Redux"],
      },
      {
        label: "Languages & Markup",
        items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3"],
      },
      {
        label: "Core Strengths",
        items: [
          "Component-Based Architecture",
          "State Management",
          "Performance Optimization",
          "Responsive UI",
          "Cross-Platform Mobile (Android & iOS)",
        ],
      },
    ],
  },
  {
    id: "backend",
    code: "MOD // 02",
    title: "Backend, Databases & Integrations",
    subtitle: "Working knowledge, REST API debugging & payments",
    groups: [
      {
        label: "Backend & API Debugging",
        items: ["Node.js", "Python", "Laravel (PHP)", "RESTful APIs"],
      },
      {
        label: "Databases",
        items: ["MySQL", "MongoDB"],
      },
      {
        label: "Payments & Third-Party Services",
        items: ["Razorpay Payment Gateway"],
      },
    ],
  },
  {
    id: "workflow",
    code: "MOD // 03",
    title: "Tools & Workflow",
    subtitle: "Version control, delivery cadence & AI-assisted engineering",
    groups: [
      {
        label: "Version Control & Tracking",
        items: ["Git", "GitHub", "Bitbucket", "Jira"],
      },
      {
        label: "Development & Methodologies",
        items: [
          "Visual Studio Code",
          "AI-Assisted Development Workflows",
          "Agile",
          "Scrum",
          "SDLC",
        ],
      },
    ],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: "revrex",
    code: "PRJ-01 // FINTECH",
    title: "REVREX",
    subtitle: "Enterprise Accounting & Ledger Platform",
    role: "Software Engineer",
    company: "Datacaliper Pvt Ltd",
    domain: "FinTech & Accounting",
    stack: ["React.js", "TypeScript", "Python", "REST APIs"],
    platforms: ["Web Platform"],
    accent: "cyan",
    overview:
      "A cloud-based enterprise accounting and general ledger software platform designed for complex financial workflows.",
    contributions: [
      "Engineered modular, reusable front-end components in React.js for core accounting and reporting screens.",
      "Integrated complex financial workflows with Python backend REST APIs, debugging API payloads and data-flow edge cases to maintain high transaction accuracy.",
    ],
  },
  {
    id: "kiddebudde",
    code: "PRJ-02 // CONSUMER",
    title: "KiddeBudde & KiddeBudde Partner",
    subtitle: "Parenting Ecosystem",
    role: "Software Engineer",
    company: "Approlabs Pvt Ltd",
    domain: "Consumer Platforms",
    stack: ["React Native", "React.js", "Node.js", "MongoDB", "Razorpay"],
    platforms: ["Android & iOS", "Web Portal"],
    accent: "violet",
    overview:
      "A dual-sided consumer and vendor parenting platform available across mobile and web.",
    contributions: [
      "Built both the consumer mobile app and partner management interfaces using React Native and React.js.",
      "Integrated the Razorpay payment gateway to support secure in-app bookings, subscriptions, and payment tracking.",
      "Collaborated on Node.js and MongoDB REST APIs to ensure seamless data sync between partners and end users.",
    ],
  },
  {
    id: "vitaraka-ats",
    code: "PRJ-03 // LOGISTICS",
    title: "Vitaraka & ATS",
    subtitle: "Field Service & Supply Chain Mobile Suite",
    role: "Software Engineer",
    company: "Approlabs Pvt Ltd",
    domain: "Field-Service & Logistics",
    stack: ["React Native", "Node.js", "MySQL", "REST APIs"],
    platforms: ["Android & iOS"],
    accent: "emerald",
    overview:
      "Production mobile applications built for field operations — Vitaraka for gas distribution logistics and ATS for field-service management.",
    contributions: [
      "Developed real-time mobile workflows for inventory management, delivery scheduling, and service request handling.",
      "Built live engineer/field-staff tracking and automated digital invoice generation directly within the React Native apps.",
    ],
  },
  {
    id: "adsum",
    code: "PRJ-04 // FIELD OPS",
    title: "Adsum",
    subtitle: "Field Service Management Application",
    role: "React Native Developer",
    company: "Dynascope Technologies",
    domain: "Field-Service & Logistics",
    stack: ["React Native", "React.js", "Laravel", "REST APIs"],
    platforms: ["Android & iOS", "Web Dashboard"],
    accent: "sky",
    overview:
      "A cross-platform mobile and web field-service platform connecting dispatch teams with on-site technicians.",
    contributions: [
      "Built and maintained core mobile workflows in React Native and web dashboard features in React.js.",
      "Integrated Laravel backend REST APIs to keep job status updates, technician schedules, and service logs synchronized.",
    ],
  },
  {
    id: "22-yards",
    code: "PRJ-05 // SPORTS TECH",
    title: "22 Yards",
    subtitle: "Live Cricket Scoring & Tournament Admin Platform",
    role: "Software Engineer",
    company: "Approlabs Pvt Ltd",
    domain: "Sports Tech",
    stack: ["Angular", "Node.js", "MySQL", "Payment Gateway"],
    platforms: ["Web Platform"],
    accent: "amber",
    overview:
      "A web platform for live match scoring, tournament management, and organizer administration.",
    contributions: [
      "Built real-time cricket scoring interfaces and tournament organizer admin dashboards using Angular.",
      "Integrated online payment workflows and RESTful Node.js/MySQL backend services.",
    ],
  },
];

export const WORK_EXPERIENCE: ExperienceItem[] = [
  {
    id: "datacaliper",
    code: "NODE // 01",
    role: "Software Engineer",
    company: "Datacaliper Pvt Ltd",
    location: "Chennai",
    period: "June 2026 – Present",
    current: true,
    highlights: [
      "Developing front-end features for REVREX using React.js and integrating Python backend REST APIs.",
      "Debugging backend API issues to keep financial data flows reliable and collaborating in Agile/Scrum sprints via Git and Jira.",
    ],
    tags: ["React.js", "TypeScript", "Python REST APIs", "Git", "Jira"],
  },
  {
    id: "dynascope",
    code: "NODE // 02",
    role: "React Native Developer",
    company: "Dynascope Technologies",
    location: "Chennai",
    period: "November 2025 – May 2026",
    highlights: [
      "Built and maintained mobile and web features for Adsum using React Native, React.js, and Laravel REST APIs.",
    ],
    tags: ["React Native", "React.js", "Laravel REST APIs"],
  },
  {
    id: "approlabs",
    code: "NODE // 03",
    role: "Software Engineer",
    company: "Approlabs Private Limited",
    location: "Chennai",
    period: "February 2022 – November 2025",
    highlights: [
      "Architected and delivered multiple production apps (KiddeBudde, Vitaraka, ATS, and 22 Yards) across React Native, React.js, and Angular.",
      "Integrated Razorpay payment gateways, built real-time field tracking and invoicing modules, and troubleshot Node.js, MySQL, and MongoDB APIs using AI-assisted workflows.",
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
