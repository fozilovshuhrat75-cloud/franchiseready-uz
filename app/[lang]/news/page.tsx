import type { Metadata } from "next";
import { NewsList } from "@/components/Client";
import { Note, PageHead, TrnNotice } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "news"), description: tx(lang, "FSA yangiliklari, franşiza bozori böyiça maqolalar va tadbirlar."), alternates: { canonical: `/${lang}/news` } };
}

export default async function News({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "news")} lead={tx(lang, "Assotsiatsiya yangiliklari, bozor böyiça maqolalar va tadbirlar.")} />
      <section className="band"><div className="w"><NewsList lang={lang} /><Note>{t(lang, "sample")}</Note></div></section>
    </>
  );
}
