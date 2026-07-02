import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2 } from "lucide-react";
import { Container } from "@/components/Container";
import { RichText } from "@/components/RichText";
import { getProgram } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";

interface Props {
  params: Promise<{ slug: string }>;
}

const levelLabels: Record<string, string> = {
  "pre-primary": "Pre-Primary",
  primary: "Primary",
  middle: "Middle School",
  secondary: "Secondary",
  "higher-secondary": "Higher Secondary",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const program = await getProgram(slug);
  return {
    title: program?.name || "Program",
    description: program?.description?.slice(0, 160),
  };
}

export default async function ProgramDetailPage({ params }: Props) {
  const { slug } = await params;
  const program = await getProgram(slug);
  if (!program) notFound();

  const img = getStrapiMedia(program.image);

  return (
    <article className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Link
          href="/academics"
          className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 hover:text-brand-700"
        >
          <ArrowLeft className="h-4 w-4" /> Back to academics
        </Link>

        {program.level && (
          <span className="mt-6 inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-700">
            {levelLabels[program.level] || program.level}
          </span>
        )}

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {program.name}
        </h1>

        {program.department && (
          <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-slate-500">
            <Building2 className="h-4 w-4" />
            {program.department.name} Department
          </p>
        )}

        {img && (
          <div className="relative mt-8 aspect-video overflow-hidden rounded-2xl">
            <Image
              src={img}
              alt={program.image?.alternativeText || program.name}
              fill
              priority
              className="object-cover"
            />
          </div>
        )}

        <div className="mt-8">
          <RichText content={program.description} />
        </div>
      </Container>
    </article>
  );
}
