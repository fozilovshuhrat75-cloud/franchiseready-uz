import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dl } from "@/lib/data";
import { LANGS, type Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { ResearchView } from "../view";
import { alt } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang, year: String(dl(lang).RESEARCH.year) }));
}
export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; year: string }> }): Promise<Metadata> {
  const { lang, year } = await params;
  return { title: { absolute: `${tx(lang, "Oʻzbekiston franshiza bozori")} ${year} — ${tx(lang, "FSA tadqiqoti")}` }, description: dl(lang).RESEARCH.summary, alternates: alt(lang, `/research/${year}`) };
}
export default async function ResearchYear({ params }: { params: Promise<{ lang: Lang; year: string }> }) {
  const { lang, year } = await params;
  if (+year !== dl(lang).RESEARCH.year) notFound();
  return <ResearchView lang={lang} />;
}
