import type { Metadata, Viewport } from "next";
import { Noto_Sans, Noto_Serif, JetBrains_Mono } from "next/font/google";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import "@/app/globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ReadingProgress } from "@/components/layout/ReadingProgress";
import { InkDivider } from "@/components/ui/InkDivider";
import { isLocale, locales, type Locale } from "@/lib/i18n";
import { getDictionary, uiLocale } from "@/lib/i18n-dictionary";
import { getProject } from "@/lib/project";
import { siteUrl, socialImage } from "@/lib/site";

const sans = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F7F5F0",
  width: "device-width",
  initialScale: 1,
};

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const { titles } = getProject();
  const isPreview = process.env.VERCEL_ENV === "preview";
  const description = getDictionary(lang).common.metaDescription;

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: titles[lang],
      template: `%s — ${titles[lang]}`,
    },
    description,
    robots: isPreview
      ? { index: false, follow: false }
      : undefined,
    openGraph: {
      type: "website",
      siteName: titles.es,
      title: titles[lang],
      description,
      url: `/${lang}`,
      locale: lang,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: titles[lang],
      description,
      images: [socialImage.url],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = getDictionary(lang);

  return (
    <html
      lang={uiLocale(lang)}
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>
        <a className="skip" href="#contenido">
          {dict.common.skipToContent}
        </a>
        <ReadingProgress />
        <Header lang={lang as Locale} />
        <main id="contenido">{children}</main>
        <InkDivider filterId="sumi-footer" />
        <Footer lang={lang as Locale} />
      </body>
    </html>
  );
}
