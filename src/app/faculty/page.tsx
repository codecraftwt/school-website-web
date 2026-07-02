import type { Metadata } from "next";
import Image from "next/image";
import { Mail, GraduationCap, Award } from "lucide-react";
import { Container } from "@/components/Container";
import { PageHeader } from "@/components/PageHeader";
import { EmptyState } from "@/components/EmptyState";
import { getFaculty } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";
import type { FacultyMember } from "@/lib/types";

export const metadata: Metadata = {
  title: "Faculty & Staff",
  description: "Meet our dedicated team of teachers and staff.",
};

function FacultyCard({ member }: { member: FacultyMember }) {
  const photo = getStrapiMedia(member.photo);
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-center transition-shadow hover:shadow-md">
      <div className="relative mx-auto mt-6 h-28 w-28">
        {photo ? (
          <Image
            src={photo}
            alt={member.photo?.alternativeText || member.name}
            fill
            className="rounded-full object-cover"
          />
        ) : (
          <div className="grid h-28 w-28 place-items-center rounded-full bg-brand-100 text-3xl font-bold text-brand-700">
            {member.name.charAt(0)}
          </div>
        )}
        {member.isHOD && (
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full bg-accent-500 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
            HOD
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="text-lg font-semibold text-slate-900">{member.name}</h3>
        {member.designation && (
          <p className="text-sm font-medium text-brand-600">{member.designation}</p>
        )}
        {member.qualification && (
          <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Award className="h-3.5 w-3.5" />
            {member.qualification}
          </p>
        )}
        {member.bio && (
          <p className="mt-3 text-sm text-slate-600">{member.bio}</p>
        )}
        {member.email && (
          <a
            href={`mailto:${member.email}`}
            className="mt-3 inline-flex items-center gap-1.5 text-sm text-brand-600 hover:text-brand-700"
          >
            <Mail className="h-4 w-4" />
            {member.email}
          </a>
        )}
      </div>
    </div>
  );
}

export default async function FacultyPage() {
  const faculty = await getFaculty();

  // Group by department name (fallback bucket for members without a department).
  const groups = new Map<string, FacultyMember[]>();
  for (const m of faculty) {
    const key = m.department?.name || "Leadership & Others";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(m);
  }

  return (
    <>
      <PageHeader
        eyebrow="Meet the team"
        title="Faculty & Staff"
        subtitle="Our experienced and caring educators are the heart of Greenwood."
      />

      <section className="py-16">
        <Container>
          {faculty.length ? (
            <div className="space-y-14">
              {Array.from(groups.entries()).map(([dept, members]) => (
                <div key={dept}>
                  <h2 className="mb-6 flex items-center gap-2 text-xl font-bold text-slate-900">
                    <GraduationCap className="h-6 w-6 text-brand-600" />
                    {dept}
                  </h2>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {members.map((m) => (
                      <FacultyCard key={m.documentId} member={m} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="No faculty listed yet" />
          )}
        </Container>
      </section>
    </>
  );
}
