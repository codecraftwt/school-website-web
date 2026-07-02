import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { EventCard } from "@/components/EventCard";
import { SectionHeading } from "@/components/SectionHeading";
import { EmptyState } from "@/components/EmptyState";
import { getEvents } from "@/lib/api";
import { splitEventsByTime } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Events",
  description: "Upcoming and past events at our school.",
};

export default async function EventsPage() {
  const events = await getEvents();
  const { upcoming, past: pastAsc } = splitEventsByTime(events);
  const past = [...pastAsc].reverse();

  return (
    <>
      <PageHeader
        eyebrow="Calendar"
        title="Events"
        subtitle="From sports days to science fairs — here's what's happening at our school."
      />

      <section className="py-16">
        <Container className="space-y-16">
          <div>
            <SectionHeading eyebrow="Coming up" title="Upcoming Events" />
            <div className="mt-8">
              {upcoming.length ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {upcoming.map((e) => (
                    <EventCard key={e.documentId} event={e} />
                  ))}
                </div>
              ) : (
                <EmptyState title="No upcoming events" />
              )}
            </div>
          </div>

          {past.length > 0 && (
            <div>
              <SectionHeading eyebrow="Recently" title="Past Events" />
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {past.map((e) => (
                  <div key={e.documentId} className="opacity-70">
                    <EventCard event={e} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
