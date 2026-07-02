import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Quote } from "lucide-react";
import { Container } from "@/components/Container";
import { SectionHeading } from "@/components/SectionHeading";
import { Icon } from "@/components/Icon";
import { NoticeItem } from "@/components/NoticeItem";
import { EventCard } from "@/components/EventCard";
import { EmptyState } from "@/components/EmptyState";
import { getHomePage, getNotices, getEvents } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";
import { splitEventsByTime } from "@/lib/utils";

export default async function HomePage() {
  const [home, notices, events] = await Promise.all([
    getHomePage(),
    getNotices(5),
    getEvents(),
  ]);

  const heroImage = getStrapiMedia(home?.heroImage);
  const principalPhoto = getStrapiMedia(home?.principalPhoto);
  const upcoming = splitEventsByTime(events).upcoming.slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-900 text-white">
        {heroImage ? (
          <>
            <Image
              src={heroImage}
              alt={home?.heroImage?.alternativeText || "Campus"}
              fill
              priority
              className="object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-linear-to-br from-brand-950/90 via-brand-900/80 to-brand-800/60" />
          </>
        ) : (
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(circle at 15% 25%, #10b981 0, transparent 40%), radial-gradient(circle at 85% 15%, #34d399 0, transparent 40%), radial-gradient(circle at 50% 90%, #059669 0, transparent 45%)",
            }}
          />
        )}
        <Container className="relative py-24 sm:py-32">
          <div className="max-w-3xl animate-fade-in-up">
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
              {home?.heroTitle || "Where Every Child Shines"}
            </h1>
            {home?.heroSubtitle && (
              <p className="mt-6 max-w-2xl text-lg text-brand-50">
                {home.heroSubtitle}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={home?.heroCta?.href || "/admissions"}
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 shadow-sm transition-transform hover:-translate-y-0.5"
              >
                {home?.heroCta?.label || "Apply for Admission"}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href={home?.secondaryCta?.href || "/academics"}
                className="inline-flex items-center gap-2 rounded-lg border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {home?.secondaryCta?.label || "Explore Academics"}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Stats */}
      {home?.stats && home.stats.length > 0 && (
        <section className="border-b border-slate-100 bg-white">
          <Container className="grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
            {home.stats.map((stat) => (
              <div key={stat.id} className="text-center">
                <div className="mx-auto mb-2 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                  <Icon name={stat.icon} className="h-5 w-5" />
                </div>
                <div className="text-2xl font-bold text-slate-900 sm:text-3xl">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </Container>
        </section>
      )}

      {/* Features */}
      {home?.features && home.features.length > 0 && (
        <section className="bg-slate-50 py-16 sm:py-20">
          <Container>
            <SectionHeading
              center
              eyebrow="Our Strengths"
              title={home.featuresTitle || "Why Choose Us"}
              subtitle={home.featuresSubtitle}
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {home.features.map((f) => (
                <div
                  key={f.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md"
                >
                  <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white">
                    <Icon name={f.icon} className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{f.title}</h3>
                  {f.description && (
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {f.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* Notices + Events */}
      <section className="py-16 sm:py-20">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-6 flex items-end justify-between">
              <SectionHeading eyebrow="Stay Informed" title="Latest Notices" />
              <Link
                href="/notices"
                className="text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                View all
              </Link>
            </div>
            {notices.length ? (
              <div className="space-y-3">
                {notices.map((n) => (
                  <NoticeItem key={n.documentId} notice={n} />
                ))}
              </div>
            ) : (
              <EmptyState title="No notices yet" />
            )}
          </div>

          <div>
            <div className="mb-6 flex items-end justify-between">
              <SectionHeading eyebrow="Mark Your Calendar" title="Upcoming Events" />
              <Link
                href="/events"
                className="text-sm font-semibold text-brand-600 hover:text-brand-700"
              >
                View all
              </Link>
            </div>
            {upcoming.length ? (
              <div className="grid gap-5 sm:grid-cols-2">
                {upcoming.map((e) => (
                  <EventCard key={e.documentId} event={e} />
                ))}
              </div>
            ) : (
              <EmptyState title="No upcoming events" />
            )}
          </div>
        </Container>
      </section>

      {/* Principal's message */}
      {home?.principalMessage && (
        <section className="bg-brand-900 py-16 text-white sm:py-20">
          <Container className="grid items-center gap-10 md:grid-cols-[auto_1fr]">
            <div className="mx-auto">
              {principalPhoto ? (
                <Image
                  src={principalPhoto}
                  alt={home.principalName || "Principal"}
                  width={160}
                  height={160}
                  className="h-40 w-40 rounded-full object-cover ring-4 ring-brand-600"
                />
              ) : (
                <div className="grid h-40 w-40 place-items-center rounded-full bg-brand-700 text-5xl font-bold ring-4 ring-brand-600">
                  {(home.principalName || "P").charAt(0)}
                </div>
              )}
            </div>
            <div>
              <Quote className="h-8 w-8 text-brand-400" />
              <p className="mt-4 text-lg leading-relaxed text-brand-50">
                {home.principalMessage}
              </p>
              <p className="mt-4 font-semibold">
                {home.principalName}
                <span className="block text-sm font-normal text-brand-300">
                  Principal
                </span>
              </p>
            </div>
          </Container>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 sm:py-20">
        <Container>
          <div className="overflow-hidden rounded-3xl bg-linear-to-r from-brand-600 to-brand-700 px-8 py-12 text-center text-white sm:px-16">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Ready to join our community?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-50">
              Admissions are open. Take the first step towards a bright future for
              your child.
            </p>
            <Link
              href="/admissions"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-brand-700 transition-transform hover:-translate-y-0.5"
            >
              Start your application <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
