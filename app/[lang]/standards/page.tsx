import type { Metadata } from "next";
import { StandardsPage } from "@/components/Standards";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "standards"), description: tx(lang, "FSA franshiza standarti: 10 ta ochiq mezon, 100 ballik baholash tizimi va natija darajalari."), alternates: alt(lang, `/standards`) };
}

export default async function Standards({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <StandardsPage lang={lang} />;
}
