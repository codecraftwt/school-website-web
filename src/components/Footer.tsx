import Link from "next/link";
import { MapPin, Phone, Mail, GraduationCap } from "lucide-react";
import { Container } from "./Container";
import { SocialIcon } from "./SocialIcon";
import type { Global, SocialLink } from "@/lib/types";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Admissions", href: "/admissions" },
  { label: "Faculty", href: "/faculty" },
];

const resourceLinks = [
  { label: "Notices", href: "/notices" },
  { label: "News", href: "/news" },
  { label: "Events", href: "/events" },
  { label: "Downloads", href: "/downloads" },
];

export function Footer({ global }: { global: Global | null }) {
  const siteName = global?.siteName || "Greenwood International School";
  const social: SocialLink[] = global?.socialLinks ?? [];

  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-2.5 text-white">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600">
              <GraduationCap className="h-6 w-6" />
            </span>
            <span className="text-lg font-bold">{siteName}</span>
          </div>
          {global?.footerText && (
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              {global.footerText}
            </p>
          )}
          {social.length > 0 && (
            <div className="mt-5 flex gap-3">
              {social.map((s) => (
                <a
                  key={s.id}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="grid h-9 w-9 place-items-center rounded-full bg-slate-800 text-slate-300 transition-colors hover:bg-brand-600 hover:text-white"
                  aria-label={s.platform}
                >
                  <SocialIcon platform={s.platform} className="h-4 w-4" />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-brand-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Resources
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            {resourceLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-brand-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {global?.address && (
              <li className="flex gap-2.5">
                <MapPin className="h-5 w-5 shrink-0 text-brand-400" />
                <span>{global.address}</span>
              </li>
            )}
            {global?.phone && (
              <li className="flex gap-2.5">
                <Phone className="h-5 w-5 shrink-0 text-brand-400" />
                <a href={`tel:${global.phone}`} className="hover:text-brand-400">
                  {global.phone}
                </a>
              </li>
            )}
            {global?.email && (
              <li className="flex gap-2.5">
                <Mail className="h-5 w-5 shrink-0 text-brand-400" />
                <a href={`mailto:${global.email}`} className="hover:text-brand-400">
                  {global.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </Container>

      <div className="border-t border-slate-800">
        <Container className="flex flex-col items-center justify-between gap-2 py-5 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {siteName}. All rights reserved.
          </p>
          <p>
            Powered by{" "}
            <span className="font-medium text-slate-400">Next.js &amp; Strapi</span>
          </p>
        </Container>
      </div>
    </footer>
  );
}
