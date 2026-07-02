import { cache } from "react";
import { fetchAPI, fetchAPISafe } from "./strapi";
import type {
  AboutPage,
  AdmissionsPage,
  Department,
  Download,
  EventItem,
  FacultyMember,
  GalleryAlbum,
  Global,
  HomePage,
  NewsArticle,
  Notice,
  Program,
} from "./types";

const seoPopulate = { populate: { shareImage: true } };

// ---- Single types ----

export const getGlobal = cache((): Promise<Global | null> => {
  return fetchAPISafe<Global | null>("/global", null, {
    params: {
      populate: {
        logo: true,
        favicon: true,
        navLinks: true,
        socialLinks: true,
        defaultSeo: seoPopulate,
      },
    },
  });
});

export const getHomePage = cache((): Promise<HomePage | null> => {
  return fetchAPISafe<HomePage | null>("/home-page", null, {
    params: {
      populate: {
        heroImage: true,
        principalPhoto: true,
        heroCta: true,
        secondaryCta: true,
        stats: true,
        features: { populate: { image: true } },
        seo: seoPopulate,
      },
    },
  });
});

export const getAboutPage = cache((): Promise<AboutPage | null> => {
  return fetchAPISafe<AboutPage | null>("/about-page", null, {
    params: {
      populate: {
        coverImage: true,
        principalPhoto: true,
        milestones: { populate: { image: true } },
        coreValues: { populate: { image: true } },
        seo: seoPopulate,
      },
    },
  });
});

export const getAdmissionsPage = cache((): Promise<AdmissionsPage | null> => {
  return fetchAPISafe<AdmissionsPage | null>("/admissions-page", null, {
    params: {
      populate: {
        coverImage: true,
        processSteps: { populate: { image: true } },
        importantDates: { populate: { image: true } },
        prospectus: true,
        seo: seoPopulate,
      },
    },
  });
});

// ---- Notices ----

export function getNotices(limit?: number): Promise<Notice[]> {
  return fetchAPISafe<Notice[]>("/notices", [], {
    params: {
      populate: { attachments: true },
      sort: ["isPinned:desc", "publishDate:desc"],
      pagination: { pageSize: limit ?? 100 },
    },
  });
}

export async function getNotice(slug: string): Promise<Notice | null> {
  const res = await fetchAPI<Notice[]>("/notices", {
    params: {
      filters: { slug: { $eq: slug } },
      populate: { attachments: true },
    },
  });
  return res.data?.[0] ?? null;
}

// ---- News ----

export function getNews(limit?: number): Promise<NewsArticle[]> {
  return fetchAPISafe<NewsArticle[]>("/news-articles", [], {
    params: {
      populate: { cover: true },
      sort: ["publishDate:desc"],
      pagination: { pageSize: limit ?? 100 },
    },
  });
}

export async function getNewsArticle(slug: string): Promise<NewsArticle | null> {
  const res = await fetchAPI<NewsArticle[]>("/news-articles", {
    params: {
      filters: { slug: { $eq: slug } },
      populate: { cover: true },
    },
  });
  return res.data?.[0] ?? null;
}

// ---- Events ----

export function getEvents(): Promise<EventItem[]> {
  return fetchAPISafe<EventItem[]>("/events", [], {
    params: {
      populate: { cover: true },
      sort: ["startDate:asc"],
      pagination: { pageSize: 100 },
    },
  });
}

// ---- Academics ----

export function getPrograms(): Promise<Program[]> {
  return fetchAPISafe<Program[]>("/programs", [], {
    params: {
      populate: { image: true, department: true },
      sort: ["displayOrder:asc"],
      pagination: { pageSize: 100 },
    },
  });
}

export async function getProgram(slug: string): Promise<Program | null> {
  const res = await fetchAPI<Program[]>("/programs", {
    params: {
      filters: { slug: { $eq: slug } },
      populate: { image: true, department: true },
    },
  });
  return res.data?.[0] ?? null;
}

export function getDepartments(): Promise<Department[]> {
  return fetchAPISafe<Department[]>("/departments", [], {
    params: {
      populate: {
        programs: true,
        facultyMembers: { populate: { photo: true } },
      },
      pagination: { pageSize: 100 },
    },
  });
}

// ---- Faculty ----

export function getFaculty(): Promise<FacultyMember[]> {
  return fetchAPISafe<FacultyMember[]>("/faculty-members", [], {
    params: {
      populate: { photo: true, department: true },
      sort: ["isHOD:desc", "displayOrder:asc", "name:asc"],
      pagination: { pageSize: 100 },
    },
  });
}

// ---- Gallery ----

export function getGalleryAlbums(): Promise<GalleryAlbum[]> {
  return fetchAPISafe<GalleryAlbum[]>("/gallery-albums", [], {
    params: {
      populate: { cover: true },
      sort: ["date:desc"],
      pagination: { pageSize: 100 },
    },
  });
}

export async function getGalleryAlbum(slug: string): Promise<GalleryAlbum | null> {
  const res = await fetchAPI<GalleryAlbum[]>("/gallery-albums", {
    params: {
      filters: { slug: { $eq: slug } },
      populate: { cover: true, images: true },
    },
  });
  return res.data?.[0] ?? null;
}

// ---- Downloads ----

export function getDownloads(): Promise<Download[]> {
  return fetchAPISafe<Download[]>("/downloads", [], {
    params: {
      populate: { file: true },
      sort: ["publishDate:desc"],
      pagination: { pageSize: 100 },
    },
  });
}
