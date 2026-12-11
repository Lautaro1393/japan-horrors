import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TranslationBanner } from "@/components/layout/TranslationBanner";
import { SourceList } from "@/components/library/SourceList";
import { getSources } from "@/lib/content";
import { isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";
import { socialImage } from "@/lib/site";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  const robots =
    lang !== "es" ? { index: false, follow: true } : undefined;
  const description =
    "Fuentes verificadas del proyecto: archivos digitales, artículos académicos y guías bibliotecarias, con autor, fecha y derechos.";

  return {
    title: "Biblioteca",
    description,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: `/${lang}/biblioteca`,
      languages: {
        es: "/es/biblioteca",
        "x-default": "/es/biblioteca",
      },
    },
    openGraph: {
      type: "website",
      title: "Biblioteca",
      description,
      url: `/${lang}/biblioteca`,
      locale: lang,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: "Biblioteca",
      description,
      images: [socialImage.url],
    },
  };
}

export default async function LibraryPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const sources = getSources();

  return (
    <>
      <TranslationBanner lang={lang as Locale} href="/es/biblioteca" />
      <header className="wrap page-head">
        <nav className="breadcrumb" aria-label="Ruta de navegación">
          <Link href={`/${lang}`}>Inicio</Link>
          <span aria-hidden="true">/</span>
          Biblioteca
        </nav>
        <div className="kicker">
          <span className="line" />
          Biblioteca
        </div>
        <h1>Fuentes y bibliografía</h1>
        <p className="deck">
          {sources.length} fuentes iniciales verificadas: archivos digitales,
          artículos académicos y guías bibliotecarias. Cada ficha declara autor,
          fecha, archivo y derechos de reproducción.
        </p>
      </header>

      <section className="wrap page-section">
        <h2 className="visually-hidden">Fuentes verificadas</h2>
        <SourceList sources={sources} dict={dict} />
      </section>

      <section className="wrap page-section">
        <p className="note">
          Las referencias se enlazan; no se redistribuyen documentos ni imágenes
          protegidas. La política completa está en la{" "}
          <Link href={`/${lang}/metodologia`}>metodología editorial</Link>.
        </p>
      </section>
    </>
  );
}
