export type NavItem = {
  label: string;
  href: string;
};

export type ServiceIconKey =
  | "building"
  | "rocket"
  | "shopping-bag"
  | "refresh";

export type ServiceItem = {
  id: string;
  slug?: string;
  title: string;
  shortDescription: string;
  description: string;
  icon: ServiceIconKey;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
  sortOrder?: number;
  isPublished?: boolean;
};

export type PortfolioMockupVariant = "real-estate" | "ecommerce" | "agency";

export type PortfolioProject = {
  id: string;
  slug?: string;
  title: string;
  category: string;
  badge: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  variant: PortfolioMockupVariant;
  sortOrder?: number;
  isPublished?: boolean;
};

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
  outcome: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  sortOrder?: number;
  isPublished?: boolean;
};

export type CoreValue = {
  title: string;
  description: string;
};

export type SocialLinks = {
  github?: string;
  linkedin?: string;
  x?: string;
};

export type SiteSettings = {
  id?: string;
  siteName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  contactLocation: string;
  socialLinks: SocialLinks;
};

export type PageContentRecord = {
  id: string;
  pageSlug: string;
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  isPublished: boolean;
};

export type EnquiryStatus = "new" | "in_progress" | "closed";

export type EnquiryRecord = {
  id: string;
  fullName: string;
  email: string;
  projectType: string;
  message: string;
  status: EnquiryStatus;
  adminNotes: string | null;
  createdAt: string;
};

export type SeoSettingRecord = {
  id: string;
  pageSlug: string;
  metaTitle: string;
  metaDescription: string;
  ogTitle: string;
  ogDescription: string;
  noIndex: boolean;
};

export type AdminProfile = {
  id: string;
  email: string;
  fullName: string | null;
  role: "admin" | "editor";
  isActive: boolean;
};
