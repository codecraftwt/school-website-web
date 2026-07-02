import type { Metadata } from "next";
import { MapPin, Phone, Mail } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { ContactForm } from "@/components/ContactForm";
import { getGlobal } from "@/lib/api";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with our school. We'd love to hear from you.",
};

export default async function ContactPage() {
  const global = await getGlobal();

  return (
    <>
      <PageHeader
        eyebrow="We're here to help"
        title="Contact Us"
        subtitle="Have a question or want to visit us? Reach out using the details below or send us a message."
      />

      <section className="py-16">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          {/* Contact info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-900">Get in touch</h2>
            <div className="space-y-5">
              {global?.address && (
                <div className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <MapPin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Address</p>
                    <p className="text-slate-600">{global.address}</p>
                  </div>
                </div>
              )}
              {global?.phone && (
                <div className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Phone</p>
                    <a href={`tel:${global.phone}`} className="text-slate-600 hover:text-brand-600">
                      {global.phone}
                    </a>
                  </div>
                </div>
              )}
              {global?.email && (
                <div className="flex gap-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <a href={`mailto:${global.email}`} className="text-slate-600 hover:text-brand-600">
                      {global.email}
                    </a>
                  </div>
                </div>
              )}
            </div>

            {global?.mapEmbedUrl && (
              <div className="overflow-hidden rounded-2xl border border-slate-200">
                <iframe
                  src={global.mapEmbedUrl}
                  width="100%"
                  height="260"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="School location map"
                />
              </div>
            )}
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <h2 className="text-2xl font-bold text-slate-900">Send us a message</h2>
            <p className="mt-1 text-sm text-slate-500">
              Fill out the form and we&apos;ll respond as soon as possible.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
