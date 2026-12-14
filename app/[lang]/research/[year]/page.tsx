import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RESEARCH } from "@/lib/data";
import { LANGS, type Lang } from "@/lib/i18n";
import { ResearchView } from "../view";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang, year: String(RESEARCH.year) }));
}
export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; year: string }> }): Promise<Metadata> {
  const { lang, year } = await params;
  return { title: `O'zbekiston franshiza bozori ${year} — FSA tadqiqoti`, description: RESEARCH.summary, alternates: { canonical: `/${lang}/research/${year}` } };
}
export default async function ResearchYear({ params }: { params: Promise<{ lang: Lang; year: string }> }) {
  const { lang, year } = await params;
  if (+year !== RESEARCH.year) notFound();
  return <ResearchView lang={lang} />;
}
