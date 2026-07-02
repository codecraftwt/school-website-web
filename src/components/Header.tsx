"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, GraduationCap } from "lucide-react";
import { Container } from "./Container";
import { cn } from "@/lib/utils";
import type { LinkItem } from "@/lib/types";

interface HeaderProps {
  siteName: string;
  logoUrl?: string | null;
  navLinks: LinkItem[];
}

const FALLBACK_NAV: LinkItem[] = [
  { id: 1, label: "Home", href: "/" },
  { id: 2, label: "About", href: "/about" },
  { id: 3, label: "Academics", href: "/academics" },
  { id: 4, label: "Faculty", href: "/faculty" },
  { id: 5, label: "Notices", href: "/notices" },
  { id: 6, label: "News", href: "/news" },
  { id: 7, label: "Events", href: "/events" },
  { id: 8, label: "Gallery", href: "/gallery" },
  { id: 9, label: "Downloads", href: "/downloads" },
  { id: 10, label: "Contact", href: "/contact" },
];

export function Header({ siteName, logoUrl, navLinks }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const links = navLinks.length ? navLinks : FALLBACK_NAV;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={siteName}
              width={40}
              height={40}
              className="h-10 w-10 rounded-lg object-contain"
            />
          ) : (
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-600 text-white">
              <GraduationCap className="h-6 w-6" />
            </span>
          )}
          <span className="text-base font-bold leading-tight text-slate-900 sm:text-lg">
            {siteName}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <Link
              key={link.id ?? link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive(link.href)
                  ? "text-brand-700"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/admissions"
            className="ml-2 rounded-md bg-brand-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
          >
            Apply Now
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-md text-slate-700 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {links.map((link) => (
              <Link
                key={link.id ?? link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-md px-3 py-2 text-sm font-medium",
                  isActive(link.href)
                    ? "bg-brand-50 text-brand-700"
                    : "text-slate-700 hover:bg-slate-100"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/admissions"
              onClick={() => setOpen(false)}
              className="mt-1 rounded-md bg-brand-600 px-3 py-2 text-center text-sm font-semibold text-white"
            >
              Apply Now
            </Link>
          </Container>
        </div>
      )}
    </header>
  );
}
