import type { Metadata } from "next";
import { getStrapiMedia } from "./strapi";
import type { Seo } from "./types";

/**
 * Builds Next.js metadata from an optional Strapi SEO component, falling back
 * to a provided title/description when SEO fields are not set.
 */
export function buildMetadata(
  seo: Seo | null | undefined,
  fallbackTitle: string,
  fallbackDescription?: string | null
): Metadata {
  const title = seo?.metaTitle || fallbackTitle;
  const description =
    seo?.metaDescription || fallbackDescription || undefined;
  const image = getStrapiMedia(seo?.shareImage);

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: image ? [{ url: image }] : undefined,
    },
  };
}
