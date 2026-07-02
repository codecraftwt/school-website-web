import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, User } from "lucide-react";
import { Container } from "@/components/Container";
import { RichText } from "@/components/RichText";
import { getNewsArticle } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsArticle(slug);
  return {
    title: article?.title || "News",
    description: article?.excerpt || article?.body?.slice(0, 160),
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getNewsArticle(slug);
  if (!article) notFound();

  const cover = getStrapiMedia(article.cover);

  return (
    <article className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to news
        </Link>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {article.title}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-slate-500">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="h-4 w-4" />
            {formatDate(article.publishDate)}
          </span>
          {article.author && (
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4" />
              {article.author}
            </span>
          )}
        </div>

        {cover && (
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl">
            <Image
              src={cover}
              alt={article.cover?.alternativeText || article.title}
              fill
              priority
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-8">
          <RichText content={article.body} />
        </div>
      </Container>
    </article>
  );
}
