import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { getNews } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "News",
  description: "Latest news and stories from our school community.",
};

export default async function NewsPage() {
  const news = await getNews();

  return (
    <>
      <PageHeader
        eyebrow="What's happening"
        title="School News"
        subtitle="Achievements, stories and updates from across our campus."
      />
      <section className="py-16">
        <Container>
          {news.length ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {news.map((article) => {
                const cover = getStrapiMedia(article.cover);
                return (
                  <Link
                    key={article.documentId}
                    href={`/news/${article.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
                  >
                    <div className="relative h-48 bg-brand-50">
                      {cover ? (
                        <Image
                          src={cover}
                          alt={article.cover?.alternativeText || article.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full w-full bg-linear-to-br from-brand-400 to-brand-600" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <CalendarDays className="h-3.5 w-3.5" />
                        {formatDate(article.publishDate)}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-slate-900 group-hover:text-brand-700">
                        {article.title}
                      </h3>
                      {article.excerpt && (
                        <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">
                          {article.excerpt}
                        </p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                        Read more <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState title="No news yet" />
          )}
        </Container>
      </section>
    </>
  );
}
