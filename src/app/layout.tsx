import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getGlobal } from "@/lib/api";
import { getStrapiMedia } from "@/lib/strapi";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const global = await getGlobal();
  const siteName = global?.siteName || "Greenwood International School";
  const seo = global?.defaultSeo;
  return {
    title: {
      default: seo?.metaTitle || siteName,
      template: `%s | ${siteName}`,
    },
    description:
      seo?.metaDescription ||
      "A premier school offering holistic education and academic excellence.",
    icons: getStrapiMedia(global?.favicon)
      ? { icon: getStrapiMedia(global?.favicon) as string }
      : undefined,
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const global = await getGlobal();

  return (
    <html lang="en" className={`${geistSans.variable} h-full`}>
      <body className="flex min-h-full flex-col bg-white text-slate-800 antialiased">
        <Header
          siteName={global?.siteName || "Greenwood International School"}
          logoUrl={getStrapiMedia(global?.logo)}
          navLinks={global?.navLinks ?? []}
        />
        <main className="flex-1">{children}</main>
        <Footer global={global} />
      </body>
    </html>
  );
}
