import type { Metadata } from "next";
import { Quiz } from "@/components/Client";
import { Note, PageHead, TrnNotice } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "check"), description: tx(lang, "Franşizani sotib olişdan oldin 10 ta savolga javob bering va FSA mezonlariga qançalik mos ekanini bilib oling."), alternates: { canonical: `/${lang}/check` } };
}

export default async function Check({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "check")} lead={tx(lang, "10 ta savolga javob bering va tanlagan franşizangiz FSA mezonlariga qançalik mos ekanini bilib oling. 3 daqiqa, bepul.")} />
      <section className="band"><div className="w"><div className="quiz"><Quiz lang={lang} /></div><Note>{tx(lang, "Natija tavsiya xarakterida, rasmiy FSA bahosi emas.")}</Note></div></section>
    </>
  );
}
