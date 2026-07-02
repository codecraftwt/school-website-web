import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Container } from "@/components/Container";
import { GalleryGrid } from "@/components/GalleryGrid";
import { EmptyState } from "@/components/EmptyState";
import { getGalleryAlbum } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const album = await getGalleryAlbum(slug);
  return {
    title: album?.title || "Album",
    description: album?.description || undefined,
  };
}

export default async function AlbumPage({ params }: Props) {
  const { slug } = await params;
  const album = await getGalleryAlbum(slug);
  if (!album) notFound();

  const images = (album.images ?? [])
    .map((img) => ({
      id: img.id,
      url: getStrapiMedia(img) as string,
      alt: img.alternativeText || album.title,
    }))
    .filter((i) => i.url);

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <Link
          href="/gallery"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to gallery
        </Link>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {album.title}
        </h1>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          {album.date && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" />
              {formatDate(album.date)}
            </span>
          )}
        </div>
        {album.description && (
          <p className="mt-3 max-w-2xl text-slate-600">{album.description}</p>
        )}

        <div className="mt-8">
          {images.length ? (
            <GalleryGrid images={images} />
          ) : (
            <EmptyState
              title="No photos in this album yet"
              message="Photos will appear here once they are uploaded in the admin panel."
            />
          )}
        </div>
      </Container>
    </section>
  );
}
