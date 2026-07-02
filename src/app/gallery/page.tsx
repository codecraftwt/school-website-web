import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ImageIcon, CalendarDays } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { getGalleryAlbums } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photo albums capturing life at our school.",
};

export default async function GalleryPage() {
  const albums = await getGalleryAlbums();

  return (
    <>
      <PageHeader
        eyebrow="Moments"
        title="Photo Gallery"
        subtitle="A glimpse into the vibrant life, events and celebrations at our school."
      />

      <section className="py-16">
        <Container>
          {albums.length ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {albums.map((album) => {
                const cover = getStrapiMedia(album.cover);
                return (
                  <Link
                    key={album.documentId}
                    href={`/gallery/${album.slug}`}
                    className="group relative block aspect-4/3 overflow-hidden rounded-2xl bg-brand-100"
                  >
                    {cover ? (
                      <Image
                        src={cover}
                        alt={album.cover?.alternativeText || album.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="grid h-full w-full place-items-center bg-linear-to-br from-brand-500 to-brand-700 text-white">
                        <ImageIcon className="h-12 w-12 opacity-80" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-0 p-4 text-white">
                      <h3 className="text-lg font-semibold">{album.title}</h3>
                      {album.date && (
                        <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-white/80">
                          <CalendarDays className="h-3.5 w-3.5" />
                          {formatDate(album.date)}
                        </p>
                      )}
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState title="No albums yet" />
          )}
        </Container>
      </section>
    </>
  );
}
