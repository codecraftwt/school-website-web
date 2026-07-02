import type { Metadata } from "next";
import { Download as DownloadIcon, FileText } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { getDownloads } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";
import { formatDate, formatFileSize } from "@/lib/utils";
import type { Download } from "@/lib/types";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Download syllabus, forms, results and other documents.",
};

const categoryLabels: Record<string, string> = {
  syllabus: "Syllabus",
  form: "Forms",
  result: "Results",
  newsletter: "Newsletters",
  calendar: "Calendars",
  other: "Other Documents",
};

export default async function DownloadsPage() {
  const downloads = await getDownloads();

  const groups = new Map<string, Download[]>();
  for (const d of downloads) {
    const key = d.category || "other";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(d);
  }

  return (
    <>
      <PageHeader
        eyebrow="Resources"
        title="Downloads"
        subtitle="Access syllabus, forms, results, newsletters and other important documents."
      />

      <section className="py-16">
        <Container>
          {downloads.length ? (
            <div className="space-y-12">
              {Array.from(groups.entries()).map(([cat, items]) => (
                <div key={cat}>
                  <h2 className="mb-4 text-xl font-bold text-slate-900">
                    {categoryLabels[cat] || cat}
                  </h2>
                  <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                    {items.map((d) => {
                      const url = getStrapiMedia(d.file);
                      return (
                        <a
                          key={d.documentId}
                          href={url || "#"}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-4 transition-colors hover:bg-brand-50"
                        >
                          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-600">
                            <FileText className="h-5 w-5" />
                          </span>
                          <div className="flex-1">
                            <p className="font-medium text-slate-900">{d.title}</p>
                            {d.description && (
                              <p className="text-sm text-slate-500">{d.description}</p>
                            )}
                            <p className="mt-0.5 text-xs text-slate-400">
                              {formatDate(d.publishDate)}
                              {d.file?.size ? ` · ${formatFileSize(d.file.size)}` : ""}
                            </p>
                          </div>
                          <DownloadIcon className="h-5 w-5 shrink-0 text-slate-400" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No downloads yet"
              message="Documents such as syllabus, forms and results will appear here once uploaded."
            />
          )}
        </Container>
      </section>
    </>
  );
}
