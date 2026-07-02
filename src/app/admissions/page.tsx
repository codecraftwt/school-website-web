import type { Metadata } from "next";
import { Download as DownloadIcon } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { SectionHeading } from "@/components/SectionHeading";
import { RichText } from "@/components/RichText";
import { Icon } from "@/components/Icon";
import { AdmissionForm } from "@/components/AdmissionForm";
import { getAdmissionsPage } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";
import { buildMetadata } from "@/lib/seo";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getAdmissionsPage();
  return buildMetadata(
    page?.seo,
    page?.title || "Admissions",
    "Apply to join our school community. Learn about our admissions process."
  );
}

export default async function AdmissionsPage() {
  const page = await getAdmissionsPage();
  const prospectus = getStrapiMedia(page?.prospectus);

  return (
    <>
      <PageHeader
        eyebrow="Join our community"
        title={page?.title || "Admissions"}
        image={page?.coverImage}
      />

      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-12">
            {page?.intro && (
              <div>
                <RichText content={page.intro} />
                {prospectus && (
                  <a
                    href={prospectus}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
                  >
                    <DownloadIcon className="h-4 w-4" /> Download Prospectus
                  </a>
                )}
              </div>
            )}

            {page?.processSteps && page.processSteps.length > 0 && (
              <div>
                <SectionHeading eyebrow="How to apply" title="Admission Process" />
                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  {page.processSteps.map((step) => (
                    <div
                      key={step.id}
                      className="rounded-2xl border border-slate-200 bg-white p-5"
                    >
                      <div className="mb-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                        <Icon name={step.icon} className="h-5 w-5" />
                      </div>
                      <h3 className="font-semibold text-slate-900">{step.title}</h3>
                      {step.description && (
                        <p className="mt-1 text-sm text-slate-600">
                          {step.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {page?.importantDates && page.importantDates.length > 0 && (
              <div>
                <SectionHeading eyebrow="Save the date" title="Important Dates" />
                <div className="mt-6 divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  {page.importantDates.map((d) => (
                    <div key={d.id} className="flex items-center justify-between p-4">
                      <span className="font-medium text-slate-900">{d.title}</span>
                      <span className="text-sm text-slate-500">{d.description}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {page?.feeHighlights && (
              <div>
                <SectionHeading eyebrow="Fees" title="Fee Highlights" />
                <div className="mt-4">
                  <RichText content={page.feeHighlights} />
                </div>
              </div>
            )}
          </div>

          {/* Inquiry form */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-slate-900">Admission Enquiry</h2>
              <p className="mt-1 text-sm text-slate-500">
                Interested in enrolling? Submit an enquiry and our team will reach out.
              </p>
              <div className="mt-6">
                <AdmissionForm />
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
