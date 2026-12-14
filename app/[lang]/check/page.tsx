import type { Metadata } from "next";
import { Quiz } from "@/components/Client";
import { Note, PageHead, TrnNotice } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "check"), description: "Franshizani sotib olishdan oldin 10 ta savolga javob bering va FSA mezonlariga qanchalik mos ekanini bilib oling.", alternates: { canonical: `/${lang}/check` } };
}

export default async function Check({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "check")} lead="10 ta savolga javob bering va tanlagan franshizangiz FSA mezonlariga qanchalik mos ekanini bilib oling. 3 daqiqa, bepul." />
      <section className="band"><div className="w"><div className="quiz"><Quiz lang={lang} /></div><Note>Natija tavsiya xarakterida, rasmiy FSA bahosi emas.</Note></div></section>
    </>
  );
}
