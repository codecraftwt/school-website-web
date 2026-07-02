import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";
import { EmptyState } from "@/components/EmptyState";
import { getPrograms, getDepartments } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";

export const metadata: Metadata = {
  title: "Academics",
  description: "Explore our academic programs and departments.",
};

const levelLabels: Record<string, string> = {
  "pre-primary": "Pre-Primary",
  primary: "Primary",
  middle: "Middle School",
  secondary: "Secondary",
  "higher-secondary": "Higher Secondary",
};

export default async function AcademicsPage() {
  const [programs, departments] = await Promise.all([
    getPrograms(),
    getDepartments(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Learning at Greenwood"
        title="Academics"
        subtitle="A progressive, well-rounded curriculum designed to help every student grow from their first day to graduation."
      />

      <section className="py-16">
        <Container>
          <SectionHeading eyebrow="Programs" title="Academic Programs" />
          {programs.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {programs.map((p) => {
                const img = getStrapiMedia(p.image);
                return (
                  <Link
                    key={p.documentId}
                    href={`/academics/${p.slug}`}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-md"
                  >
                    <div className="relative h-40 bg-brand-50">
                      {img ? (
                        <Image
                          src={img}
                          alt={p.image?.alternativeText || p.name}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="grid h-full w-full place-items-center bg-linear-to-br from-brand-500 to-brand-700 text-white">
                          <Icon name="book" className="h-10 w-10 opacity-80" />
                        </div>
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      {p.level && (
                        <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                          {levelLabels[p.level] || p.level}
                        </span>
                      )}
                      <h3 className="mt-1 text-lg font-semibold text-slate-900 group-hover:text-brand-700">
                        {p.name}
                      </h3>
                      {p.description && (
                        <p className="mt-2 line-clamp-3 flex-1 text-sm text-slate-600">
                          {p.description}
                        </p>
                      )}
                      <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                        Learn more <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <EmptyState title="No programs yet" />
          )}
        </Container>
      </section>

      {departments.length > 0 && (
        <section className="bg-slate-50 py-16">
          <Container>
            <SectionHeading eyebrow="Our Faculty Structure" title="Departments" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {departments.map((d) => (
                <div
                  key={d.documentId}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white">
                    <Icon name={d.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{d.name}</h3>
                  {d.description && (
                    <p className="mt-2 text-sm text-slate-600">{d.description}</p>
                  )}
                  {d.facultyMembers && d.facultyMembers.length > 0 && (
                    <p className="mt-3 text-xs text-slate-400">
                      {d.facultyMembers.length} faculty member
                      {d.facultyMembers.length > 1 ? "s" : ""}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
