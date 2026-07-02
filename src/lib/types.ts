// Shared types describing the Strapi content model as consumed by the frontend.

export interface StrapiMediaFormat {
  url: string;
  width: number;
  height: number;
}

export interface StrapiMedia {
  id: number;
  documentId: string;
  url: string;
  name: string;
  alternativeText?: string | null;
  width?: number;
  height?: number;
  mime?: string;
  ext?: string;
  size?: number;
  formats?: Record<string, StrapiMediaFormat> | null;
}

export interface Seo {
  metaTitle: string;
  metaDescription: string;
  shareImage?: StrapiMedia | null;
}

export interface LinkItem {
  id: number;
  label: string;
  href: string;
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
}

export interface Stat {
  id: number;
  label: string;
  value: string;
  icon?: string | null;
}

export interface SectionBlock {
  id: number;
  title: string;
  description?: string | null;
  icon?: string | null;
  image?: StrapiMedia | null;
}

export interface Global {
  siteName: string;
  tagline?: string | null;
  logo?: StrapiMedia | null;
  favicon?: StrapiMedia | null;
  address?: string | null;
  phone?: string | null;
  email?: string | null;
  mapEmbedUrl?: string | null;
  footerText?: string | null;
  navLinks?: LinkItem[];
  socialLinks?: SocialLink[];
  defaultSeo?: Seo | null;
}

export interface HomePage {
  heroTitle: string;
  heroSubtitle?: string | null;
  heroImage?: StrapiMedia | null;
  heroCta?: LinkItem | null;
  secondaryCta?: LinkItem | null;
  stats?: Stat[];
  featuresTitle?: string | null;
  featuresSubtitle?: string | null;
  features?: SectionBlock[];
  principalName?: string | null;
  principalMessage?: string | null;
  principalPhoto?: StrapiMedia | null;
  seo?: Seo | null;
}

export interface AboutPage {
  title?: string | null;
  intro?: string | null;
  coverImage?: StrapiMedia | null;
  mission?: string | null;
  vision?: string | null;
  history?: string | null;
  principalName?: string | null;
  principalPhoto?: StrapiMedia | null;
  principalMessage?: string | null;
  milestones?: SectionBlock[];
  coreValues?: SectionBlock[];
  seo?: Seo | null;
}

export interface AdmissionsPage {
  title?: string | null;
  intro?: string | null;
  coverImage?: StrapiMedia | null;
  processSteps?: SectionBlock[];
  feeHighlights?: string | null;
  importantDates?: SectionBlock[];
  prospectus?: StrapiMedia | null;
  seo?: Seo | null;
}

export interface Notice {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  body?: string | null;
  category: string;
  publishDate: string;
  isPinned: boolean;
  attachments?: StrapiMedia[];
}

export interface NewsArticle {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt?: string | null;
  cover?: StrapiMedia | null;
  body?: string | null;
  author?: string | null;
  publishDate: string;
}

export interface EventItem {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description?: string | null;
  startDate: string;
  endDate?: string | null;
  location?: string | null;
  cover?: StrapiMedia | null;
}

export interface Department {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  description?: string | null;
  icon?: string | null;
  programs?: Program[];
  facultyMembers?: FacultyMember[];
}

export interface Program {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  level: string;
  description?: string | null;
  image?: StrapiMedia | null;
  displayOrder?: number;
  department?: Department | null;
}

export interface FacultyMember {
  id: number;
  documentId: string;
  name: string;
  photo?: StrapiMedia | null;
  designation?: string | null;
  qualification?: string | null;
  bio?: string | null;
  email?: string | null;
  isHOD?: boolean;
  displayOrder?: number;
  department?: Department | null;
}

export interface GalleryAlbum {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  date?: string | null;
  description?: string | null;
  cover?: StrapiMedia | null;
  images?: StrapiMedia[];
}

export interface Download {
  id: number;
  documentId: string;
  title: string;
  description?: string | null;
  category: string;
  file?: StrapiMedia | null;
  publishDate: string;
}

export interface StrapiResponse<T> {
  data: T;
  meta: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}
