import type {
  CoreValue,
  FaqItem,
  NavItem,
  PortfolioProject,
  ProcessStep,
  ServiceItem,
} from "@/types";

export const AGENCY_NAME = "WebNova Aura Enterprises";

export const DEMO_CONTACT = {
  email: "demo@example.com",
  phone: "+92 300 0000000 (DEMO)",
  location: "Sample location — Pakistan (DEMO)",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export const SERVICES: ServiceItem[] = [
  {
    id: "business-website",
    title: "Business Website Development",
    shortDescription:
      "Multi-page corporate platforms engineered for clarity, speed, and credibility.",
    description:
      "Custom-designed business websites structured around your brand positioning, service architecture, and lead generation goals. Built with modern Next.js and TypeScript for reliable performance across every screen size.",
    icon: "building",
    deliverables: [
      "Responsive multi-page architecture",
      "Technical SEO & structured metadata",
      "Accessible UI & clean component system",
      "Fast page loads & asset optimization",
    ],
    ctaLabel: "Request Business Quote",
    ctaHref: "/contact?service=business-website",
  },
  {
    id: "landing-page",
    title: "Landing Page Development",
    shortDescription:
      "Focused, high-clarity campaign and product pages built to convert attention into action.",
    description:
      "Conversion-oriented landing pages with clear visual hierarchy, persuasive section flow, and frictionless calls to action. Ideal for product launches, service campaigns, and targeted lead capture.",
    icon: "rocket",
    deliverables: [
      "Conversion-focused section hierarchy",
      "Mobile-first responsive layout",
      "Validated lead capture forms",
      "Performance-tuned interactive UI",
    ],
    ctaLabel: "Plan a Landing Page",
    ctaHref: "/contact?service=landing-page",
  },
  {
    id: "ecommerce-website",
    title: "E-commerce Website Development",
    shortDescription:
      "Modern digital storefronts designed for smooth browsing, clear product discovery, and trust.",
    description:
      "Scalable e-commerce web experiences featuring intuitive catalog filtering, structured product detail pages, and streamlined checkout flows designed to reduce friction on both mobile and desktop.",
    icon: "shopping-bag",
    deliverables: [
      "Product catalog & category filtering UI",
      "Responsive product detail layouts",
      "Cart & checkout experience architecture",
      "SEO-ready product page structure",
    ],
    ctaLabel: "Discuss Storefront",
    ctaHref: "/contact?service=ecommerce-website",
  },
  {
    id: "redesign-maintenance",
    title: "Website Redesign & Maintenance",
    shortDescription:
      "Modernizing legacy interfaces and keeping production web applications fast, secure, and current.",
    description:
      "Comprehensive visual and technical upgrades for existing websites that feel outdated or slow, paired with structured ongoing maintenance for UI refinements, dependency updates, and stability checks.",
    icon: "refresh",
    deliverables: [
      "UI/UX audit & visual modernization",
      "Accessibility & responsive remediation",
      "Core performance & code cleanup",
      "Ongoing updates & technical support",
    ],
    ctaLabel: "Upgrade Existing Site",
    ctaHref: "/contact?service=redesign-maintenance",
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: "real-estate-concept",
    title: "Real Estate Website Concept",
    category: "Property & Architecture Showcase",
    badge: "Demo Concept — Not a Client Project",
    summary:
      "A conceptual luxury property discovery platform featuring structured neighborhood filtering, architectural specification cards, and private viewing enquiry flows.",
    highlights: [
      "Interactive property search & filter layout",
      "High-contrast dark gallery presentation",
      "Structured floorplan & specification blocks",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "App Router"],
    variant: "real-estate",
  },
  {
    id: "ecommerce-concept",
    title: "E-commerce Website Concept",
    category: "Direct-to-Consumer Storefront",
    badge: "Demo Concept — Not a Client Project",
    summary:
      "A conceptual modern hardware and lifestyle storefront built around clean product comparison, variant selection states, and a distraction-free slide-over bag experience.",
    highlights: [
      "Category & attribute filter bar",
      "Editorial product showcase grid",
      "Streamlined cart summary interface",
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    variant: "ecommerce",
  },
  {
    id: "business-agency-concept",
    title: "Business Agency Website Concept",
    category: "B2B Consulting & Digital Studio",
    badge: "Demo Concept — Not a Client Project",
    summary:
      "A conceptual corporate consulting presence designed to communicate complex technical capabilities through modular service matrices, case study structures, and clear enquiry paths.",
    highlights: [
      "Executive-grade dark visual system",
      "Modular capability & process breakdown",
      "Accessible multi-step contact flow",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Accessible UI"],
    variant: "agency",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    description:
      "We align on your business objectives, target audience, technical constraints, and the exact role your website needs to play.",
    outcome: "Clear project brief and defined scope boundaries.",
  },
  {
    step: "02",
    title: "Planning",
    description:
      "We map out the sitemap, page hierarchy, component architecture, and content requirements before any visual build begins.",
    outcome: "Structured information architecture and milestone plan.",
  },
  {
    step: "03",
    title: "Design",
    description:
      "We craft a cohesive visual system—typography, color contrast, spacing, and responsive layouts—tailored to your brand.",
    outcome: "Consistent UI system ready for production implementation.",
  },
  {
    step: "04",
    title: "Development",
    description:
      "We build clean, modular, strictly typed components using Next.js, React, TypeScript, and Tailwind CSS.",
    outcome: "Accessible, maintainable, and responsive frontend codebase.",
  },
  {
    step: "05",
    title: "Testing",
    description:
      "We verify keyboard navigation, mobile and desktop breakpoints, form validation, linting, and production build integrity.",
    outcome: "Verified cross-device quality with zero build or lint errors.",
  },
  {
    step: "06",
    title: "Delivery",
    description:
      "We prepare the final release, hand over clean documentation, and ensure you have everything needed for launch and growth.",
    outcome: "Production-ready codebase and clear operational handoff.",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "timelines",
    question: "What does a typical project timeline look like?",
    answer:
      "Timelines depend on scope and complexity. A focused landing page typically takes 1 to 2 weeks, a multi-page business website takes 3 to 5 weeks, and larger e-commerce or custom web applications are scoped by milestone during Planning.",
  },
  {
    id: "revisions",
    question: "How are design and development revisions handled?",
    answer:
      "Structured review checkpoints are built into the Planning, Design, and Testing stages. Gathering consolidated feedback at each milestone keeps iterations focused and prevents late-stage rework.",
  },
  {
    id: "content",
    question: "Do we need to provide all text and imagery upfront?",
    answer:
      "Having core brand copy and assets early helps speed up layout decisions, though we also define clear content slots during Planning so you know exactly what headlines, descriptions, and media are needed for each section.",
  },
  {
    id: "maintenance",
    question: "Is ongoing maintenance available after launch?",
    answer:
      "Yes. Through our Website Redesign & Maintenance service, we support routine dependency updates, UI enhancements, accessibility checks, and performance monitoring as your site evolves.",
  },
  {
    id: "quotations",
    question: "How are project quotations structured?",
    answer:
      "Every quotation is tailored to your actual deliverables—page count, custom interactive components, integrations, and timeline—so you receive a transparent scope breakdown with no hidden extras.",
  },
];

export const CORE_VALUES: CoreValue[] = [
  {
    title: "Clarity Over Noise",
    description:
      "Every section, heading, and interaction should serve a clear user purpose without decorative clutter.",
  },
  {
    title: "Engineering Discipline",
    description:
      "Strict TypeScript, modular components, and clean architecture keep projects maintainable long after launch.",
  },
  {
    title: "Accessibility by Default",
    description:
      "Semantic HTML, keyboard navigation, visible focus states, and strong contrast are built in from day one.",
  },
  {
    title: "Performance Conscious",
    description:
      "Lean bundles, thoughtful animations, and responsive layouts ensure smooth experiences on every device.",
  },
];
