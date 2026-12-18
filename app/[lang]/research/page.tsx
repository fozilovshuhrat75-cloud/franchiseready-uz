import type { Metadata } from "next";
import { dl } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { ResearchView } from "./view";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: `${tx(lang, "Oʻzbekiston franshiza bozori")} ${dl(lang).RESEARCH.year} — ${tx(lang, "FSA tadqiqoti")}`, description: dl(lang).RESEARCH.summary, alternates: { canonical: `/${lang}/research/${dl(lang).RESEARCH.year}` } };
}

export default async function Research({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <ResearchView lang={lang} />;
}
