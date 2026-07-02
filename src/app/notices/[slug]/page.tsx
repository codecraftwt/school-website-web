import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { Container } from "@/components/Container";
import { CategoryBadge } from "@/components/CategoryBadge";
import { RichText } from "@/components/RichText";
import { Attachments } from "@/components/Attachments";
import { getNotice } from "@/lib/api";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const notice = await getNotice(slug);
  return {
    title: notice?.title || "Notice",
    description: notice?.body?.slice(0, 160),
  };
}

export default async function NoticeDetailPage({ params }: Props) {
  const { slug } = await params;
  const notice = await getNotice(slug);
  if (!notice) notFound();

  return (
    <article className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Link
          href="/notices"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to notices
        </Link>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <CategoryBadge category={notice.category} />
          <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
            <CalendarDays className="h-4 w-4" />
            {formatDate(notice.publishDate)}
          </span>
        </div>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {notice.title}
        </h1>

        <div className="mt-8">
          <RichText content={notice.body} />
        </div>

        <Attachments files={notice.attachments} />
      </Container>
    </article>
  );
}
