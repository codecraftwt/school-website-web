import type { Metadata } from "next";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { NoticeItem } from "@/components/NoticeItem";
import { EmptyState } from "@/components/EmptyState";
import { getNotices } from "@/lib/api";

export const metadata: Metadata = {
  title: "Notices",
  description: "Official notices and announcements from the school.",
};

export default async function NoticesPage() {
  const notices = await getNotices();

  return (
    <>
      <PageHeader
        eyebrow="Announcements"
        title="Notices"
        subtitle="Stay up to date with the latest official notices and announcements."
      />
      <section className="py-16">
        <Container>
          {notices.length ? (
            <div className="mx-auto max-w-3xl space-y-3">
              {notices.map((n) => (
                <NoticeItem key={n.documentId} notice={n} />
              ))}
            </div>
          ) : (
            <EmptyState title="No notices yet" />
          )}
        </Container>
      </section>
    </>
  );
}
