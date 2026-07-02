import Image from "next/image";
import { Container } from "./Container";
import { getStrapiMedia } from "@/lib/strapi";
import type { StrapiMedia } from "@/lib/types";

export function PageHeader({
  title,
  subtitle,
  image,
  eyebrow,
}: {
  title: string;
  subtitle?: string | null;
  image?: StrapiMedia | null;
  eyebrow?: string;
}) {
  const bg = getStrapiMedia(image);

  return (
    <section className="relative overflow-hidden bg-brand-900 text-white">
      {bg ? (
        <>
          <Image
            src={bg}
            alt={image?.alternativeText || title}
            fill
            priority
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-linear-to-r from-brand-950/90 to-brand-800/70" />
        </>
      ) : (
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #10b981 0, transparent 45%), radial-gradient(circle at 80% 0%, #34d399 0, transparent 40%)",
          }}
        />
      )}
      <Container className="relative py-16 sm:py-20">
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-brand-300">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
          {title}
        </h1>
        {subtitle && (
          <p className="mt-4 max-w-2xl text-base text-brand-100 sm:text-lg">{subtitle}</p>
        )}
      </Container>
    </section>
  );
}
