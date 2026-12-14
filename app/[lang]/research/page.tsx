import type { Metadata } from "next";
import { RESEARCH } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { ResearchView } from "./view";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: `O'zbekiston franshiza bozori ${RESEARCH.year} — FSA tadqiqoti`, description: RESEARCH.summary, alternates: { canonical: `/${lang}/research/${RESEARCH.year}` } };
}

export default async function Research({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <ResearchView lang={lang} />;
}
