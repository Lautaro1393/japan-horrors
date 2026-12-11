import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SourceList } from "@/components/library/SourceList";
import { getSources } from "@/lib/content";
import { isLocale, locales } from "@/lib/i18n";
import { getDictionary } from "@/lib/i18n-dictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};

  return {
    title: "Biblioteca",
    description:
      "Fuentes verificadas del proyecto: archivos digitales, artículos académicos y guías bibliotecarias, con autor, fecha y derechos.",
    alternates: {
      canonical: `/${lang}/biblioteca`,
      languages: {
        ...Object.fromEntries(
          locales.map((locale) => [locale, `/${locale}/biblioteca`]),
        ),
        "x-default": "/es/biblioteca",
      },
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
      <header className="wrap page-head">
        <div className="breadcrumb">
          <Link href={`/${lang}`}>Inicio</Link>
          <span>/</span>
          Biblioteca
        </div>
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
