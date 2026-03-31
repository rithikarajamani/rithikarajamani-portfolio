import type {
  ExperienceItem,
  PersonalInfo,
  ProjectItem,
  SkillCategory,
} from "@/types";

export const personal: PersonalInfo = {
  name: "Rithika Rajamani",
  role: "React, Next.js & Flutter Developer",
  tagline:
    "Frontend-focused engineer building scalable web and mobile products with clean architecture",
  bio: "Software Engineer with 2.3 years of experience building production-ready mobile and web applications end-to-end. I work across Flutter, React, Next.js, and Astro.js with strong ownership in UI, state management, API integration, and scalable frontend architecture. I have led company website delivery from planning to launch, improving SEO, performance, analytics, and stakeholder-driven iteration. I am actively learning AI/RAG, Java, and backend concepts while focusing on clean, reliable, and growth-oriented engineering.",
  location: "Dharapuram, Tirupur, Tamil Nadu",
  email: "rithikarajamani@gmail.com",
  phone: "6369912399",
  linkedin: "https://www.linkedin.com/in/rithika-rajamani-9bb314241/",
  resume: "https://drive.google.com/uc?export=download&id=1_phIxO1Js4D6p9gFTtCCpL36nln52ocl",
};

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    items: ["ReactJS", "Next.js", "Astro.js", "JavaScript", "HTML/CSS", "SCSS"],
  },
  { category: "Mobile", items: ["Flutter", "Firebase"] },
  {
    category: "State Mgmt (Frontend - React/Next.js)",
    items: ["Redux Toolkit", "Redux Saga"],
  },
  {
    category: "State Mgmt (Mobile - Flutter)",
    items: ["Provider", "Riverpod", "GetX"],
  },
  {
    category: "APIs",
    items: ["REST (Axios)", "GraphQL (Apollo Client)", "Socket.io"],
  },
  {
    category: "Architecture",
    items: ["Clean Architecture", "MVC", "Microservices", "Modular Design"],
  },
  {
    category: "Tooling",
    items: ["TypeScript", "Sentry", "Husky", "ESLint", "Prettier"],
  },
  { category: "Learning", items: ["Java", "DBMS", "SQL", "Dart"] },
];

export const experiences: ExperienceItem[] = [
  {
    id: 1,
    company: "Aaludra Technologies",
    role: "Junior Software Engineer",
    period: "January 2024 – Present",
    type: "fulltime",
    focus: [
      "Worked as Frontend Tech Lead in an Enterprise Multi-Portal SaaS Platform, driving scalable component architecture and frontend delivery quality",
      "Worked as tech lead for company websites and supported delivery/maintenance across 4-5 websites with performance and SEO focus",
      "Contributed to Flutter app development with clean architecture, dependency injection, and real-time integrations",
    ],
    projects: [
      "Railway Booking Web Application (Kenya)",
      "Food Delivery Marketing Website",
      "Enterprise Multi-Portal CRM Workflows",
      "Food Delivery App (Flutter)",
      "Company and Client Marketing Websites",
    ],
  },
  {
    id: 2,
    company: "Aaludra Technologies",
    role: "Software Engineer Intern",
    period: "January 2024 – September 2024",
    type: "internship",
    focus: [
      "Learned HTML, CSS, JS -> ReactJS -> Next.js with Redux Toolkit and Redux Saga",
      "Gained experience with SCSS and Modular SCSS",
      "Built TreeView-driven modules and handled API side effects using Redux-Saga watchers",
    ],
    projects: [
      "HRMS - HR Management System",
      "Real-time Employee & Opportunity Management",
    ],
  },
  {
    id: 3,
    company: "Skewess Tech Private Limited",
    role: "Junior Flutter Developer",
    period: "August 2020 – November 2020",
    type: "internship",
    focus: [
      "Learned Flutter fundamentals - widgets, lifecycle, and state management",
      "Built a real-time labor management system using Flutter + Firebase",
      "Implemented cross-platform features with secure local storage and reusable UI patterns",
    ],
    projects: [],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 1,
    title: "Enterprise Multi-Portal SaaS Platform",
    subtitle: "Frontend Tech Lead Contribution",
    tech: [
      "Next.js 16",
      "React 19",
      "Redux Toolkit",
      "Redux Saga",
      "Tailwind CSS",
      "shadcn/ui",
      "Socket.io",
      "Sentry",
      "jsPDF",
    ],
    description:
      "Led frontend architecture for an enterprise multi-portal SaaS platform with real-time workflows and observability.",
    detailedDescription:
      "Worked as Frontend Tech Lead for an enterprise-grade multi-portal SaaS platform in the apparel domain. Built with Next.js 16 and React 19 architecture, the platform centralizes design requests, quotations, and production milestones across dedicated stakeholder portals. Established modular widget-driven UI patterns, structured Redux Toolkit and Saga flows for complex side effects, and integrated Socket.io for real-time workflow visibility. Improved reliability and debugging with full-stack Sentry observability, and enabled automated quote/invoice document generation using jsPDF under strict TypeScript and linting standards.",
    highlights: [
      "Next.js App Router, Edge runtime, and React 19 architecture",
      "Redux Toolkit + Saga for deterministic side-effect orchestration",
      "Tailwind + shadcn/ui for accessible and consistent enterprise UI",
      "Sentry observability across client, server, and edge",
      "Strict TypeScript with ESLint/Prettier + Husky quality gates",
      "Live updates via Socket.io and PDF generation via jsPDF",
    ],
    color: "#06b6d4",
  },
  {
    id: 2,
    title: "Astro.js Marketing Website",
    subtitle: "Astro.js Team-Led Delivery",
    tech: ["Astro.js", "SCSS", "Responsive Design", "SEO"],
    description:
      "Led end-to-end Astro.js website delivery with top-tier SEO, performance, accessibility, and best-practice scores.",
    detailedDescription:
      "Led an Astro.js marketing website project from planning to production rollout. Managed frontend delivery quality, coordinated reusable component structure, and ensured responsive behavior across devices. Optimized the website for discoverability and speed, delivering 100% scores in SEO, performance, accessibility, and best practices while maintaining clean and scalable code.",
    highlights: [
      "Led project delivery lifecycle",
      "100% SEO score",
      "100% Performance score",
      "100% Accessibility score",
      "100% Best Practices score",
    ],
    color: "#14b8a6",
  },
  {
    id: 3,
    title: "Food Delivery App",
    subtitle: "Customer App — Flutter",
    tech: ["Flutter", "Laravel", "Firebase", "Provider", "Dio", "get_it", "GetX"],
    description:
      "Production SaaS Flutter app with multi-tenant ordering, clean architecture, and reliable cross-platform integrations.",
    detailedDescription:
      "Built and maintained a SaaS-based food ordering app with multi-tenant onboarding, branch-based ordering, and real-time order management. Implemented clean architecture using Provider with repository/model layers and dependency injection via get_it, then strengthened API reliability through Dio interceptors and consistent error handling. Added secure storage using SharedPreferences with crypto protection, configured Firebase for Android, iOS, and Web with FCM push notifications, and integrated platform-specific file/image picker plus native sharing flows. Improved user experience with GetX route management, ScrollController-based lazy loading, localization/theming support, centralized constants, and agile-driven delivery practices.",
    highlights: [
      "Multi-tenant and branch-based real-time ordering",
      "Provider + Repository/Model + get_it architecture",
      "SharedPreferences with crypto-secured local data",
      "Firebase initialization across Android, iOS, and Web",
      "FCM push notifications and platform-specific integrations",
      "Dio interceptors, GetX routing, and lazy loading optimization",
    ],
    color: "#ec4899",
  },
  {
    id: 4,
    title: "Food Delivery Marketing Site",
    subtitle: "Restaurant SaaS",
    tech: ["Astro.js", "SCSS", "SEO"],
    description:
      "High-performance Astro.js marketing site delivered with full responsiveness and perfect technical quality scores.",
    detailedDescription:
      "Led delivery of a restaurant SaaS marketing website using Astro.js and modular SCSS. Built reusable sections across mobile, tablet, laptop, and desktop breakpoints, while optimizing lighthouse metrics and technical SEO. Delivered 100% SEO, 100% performance, and 100% accessibility scores with maintainable component structure and smooth content workflows.",
    highlights: [
      "100% SEO score",
      "100% Performance score",
      "100% Accessibility",
    ],
    color: "#7c3aed",
  },
  {
    id: 5,
    title: "HRMS",
    subtitle: "HR Management System",
    tech: ["Next.js", "Redux Saga", "Microservices"],
    description:
      "Enterprise HRMS with microservices-ready architecture, Saga-driven APIs, and scalable data management components.",
    detailedDescription:
      "Developed core modules for an HR management system in Next.js with a microservices-oriented architecture. Implemented TreeView-based dynamic data management, structured asynchronous API orchestration using Redux-Saga watchers, and clean module boundaries for maintainable growth. The implementation emphasized predictable state updates, reliable API behavior, and reusable UI patterns.",
    highlights: [
      "Microservices architecture",
      "Redux-Saga watchers",
      "TreeView component",
    ],
    color: "#f59e0b",
  },
  {
    id: 6,
    title: "Real-time Employee & Opportunity Management",
    subtitle: "Next.js CRM Platform",
    tech: ["Next.js", "GraphQL", "RBAC", "Clean Architecture"],
    description:
      "CRM-driven employee and opportunity platform with secure role-based workflows and optimized GraphQL data layers.",
    detailedDescription:
      "Built a CRM-driven employee and opportunity management system with core modules such as Dashboard, Opportunities, Employees, Tasks, Calendar, Reports, and Notifications. Implemented role-based access control (RBAC) at both screen and feature levels for users, managers, and GMs. Integrated GraphQL APIs for optimized data fetching, reduced over-fetching, and type-safe queries/mutations to improve reliability and performance. Applied clean architecture and reusable UI patterns in Next.js to keep the system modular, maintainable, and scalable.",
    highlights: [
      "Dashboard, Opportunities, Tasks, Reports, and Notifications modules",
      "Role-Based Access Control at screen and feature level",
      "GraphQL integration with type-safe query/mutation patterns",
      "Clean architecture and reusable UI components",
    ],
    color: "#3b82f6",
  },
  {
    id: 7,
    title: "Railway Booking Web Application",
    subtitle: "Kenya",
    tech: ["ReactJS", "CSS Modules", "REST APIs"],
    description:
      "Scalable railway booking web app with seamless search, ticketing, payments, and booking lifecycle flows.",
    detailedDescription:
      "Built a full-featured railway booking web application for the Kenya market using ReactJS and modular CSS architecture. Implemented train search, ticket booking for self and others, coach/class selection, secure payment flow, and full booking lifecycle operations including modification, cancellation, and rescheduling. Focused on reusable components, clean hooks-based state management, and responsive UX for production traffic.",
    highlights: [
      "Modular CSS",
      "Reusable components",
      "Hooks-based state management",
    ],
    color: "#00ff88",
  },
];
