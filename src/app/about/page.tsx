import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, Quote } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { RichText } from "@/components/RichText";
import { Icon } from "@/components/Icon";
import { getAboutPage } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const about = await getAboutPage();
  return buildMetadata(about?.seo, about?.title || "About Us", about?.intro);
}

export default async function AboutPage() {
  const about = await getAboutPage();
  const principalPhoto = getStrapiMedia(about?.principalPhoto);

  return (
    <>
      <PageHeader
        eyebrow="Get to know us"
        title={about?.title || "About Our School"}
        subtitle={about?.intro}
        image={about?.coverImage}
      />

      {/* Mission & Vision */}
      {(about?.mission || about?.vision) && (
        <section className="py-16 sm:py-20">
          <Container className="grid gap-6 md:grid-cols-2">
            {about?.mission && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white">
                  <Target className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Our Mission</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{about.mission}</p>
              </div>
            )}
            {about?.vision && (
              <div className="rounded-2xl border border-slate-200 bg-white p-8">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent-500 text-white">
                  <Eye className="h-6 w-6" />
                </div>
                <h2 className="text-xl font-bold text-slate-900">Our Vision</h2>
                <p className="mt-3 leading-relaxed text-slate-600">{about.vision}</p>
              </div>
            )}
          </Container>
        </section>
      )}

      {/* History */}
      {about?.history && (
        <section className="bg-slate-50 py-16 sm:py-20">
          <Container>
            <SectionHeading eyebrow="Our Journey" title="History" />
            <div className="mt-6 max-w-3xl">
              <RichText content={about.history} />
            </div>
          </Container>
        </section>
      )}

      {/* Core values */}
      {about?.coreValues && about.coreValues.length > 0 && (
        <section className="py-16 sm:py-20">
          <Container>
            <SectionHeading center eyebrow="What we stand for" title="Core Values" />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {about.coreValues.map((v) => (
                <div
                  key={v.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 text-center"
                >
                  <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <Icon name={v.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold text-slate-900">{v.title}</h3>
                  {v.description && (
                    <p className="mt-2 text-sm text-slate-600">{v.description}</p>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Milestones */}
      {about?.milestones && about.milestones.length > 0 && (
        <section className="bg-slate-50 py-16 sm:py-20">
          <Container>
            <SectionHeading center eyebrow="Through the years" title="Milestones" />
            <div className="relative mx-auto mt-12 max-w-4xl">
              <div
                className="absolute bottom-0 left-2 top-0 w-px -translate-x-1/2 bg-brand-200 sm:left-1/2"
                aria-hidden
              />
              <ol className="space-y-10">
                {about.milestones.map((m, i) => {
                  const isLeft = i % 2 === 0;
                  return (
                    <li
                      key={m.id}
                      className="grid grid-cols-[1rem_1fr] items-start gap-x-6 sm:grid-cols-[minmax(0,1fr)_1rem_minmax(0,1fr)] sm:gap-x-8"
                    >
                      <div className="col-start-1 row-start-1 flex justify-center sm:col-start-2">
                        <span
                          className="relative z-10 mt-1.5 block h-3 w-3 shrink-0 rounded-full bg-brand-600 ring-4 ring-brand-100"
                          aria-hidden
                        />
                      </div>
                      <div
                        className={`col-start-2 row-start-1 ${
                          isLeft
                            ? "sm:col-start-1 sm:row-start-1 sm:pr-6 sm:text-right"
                            : "sm:col-start-3 sm:row-start-1 sm:pl-6"
                        }`}
                      >
                        <h3 className="text-lg font-bold text-brand-700">{m.title}</h3>
                        {m.description && (
                          <p className="mt-1 text-sm text-slate-600">{m.description}</p>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </Container>
        </section>
      )}

      {/* Principal's message */}
      {about?.principalMessage && (
        <section className="py-16 sm:py-20">
          <Container className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
            <div className="mx-auto">
              {principalPhoto ? (
                <Image
                  src={principalPhoto}
                  alt={about.principalName || "Principal"}
                  width={180}
                  height={180}
                  className="h-44 w-44 rounded-2xl object-cover"
                />
              ) : (
                <div className="grid h-44 w-44 place-items-center rounded-2xl bg-brand-100 text-5xl font-bold text-brand-700">
                  {(about.principalName || "P").charAt(0)}
                </div>
              )}
            </div>
            <div>
              <Quote className="h-8 w-8 text-brand-300" />
              <div className="mt-3">
                <RichText content={about.principalMessage} />
              </div>
              <p className="mt-4 font-semibold text-slate-900">
                {about.principalName}
                <span className="block text-sm font-normal text-slate-500">
                  Principal
                </span>
              </p>
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
