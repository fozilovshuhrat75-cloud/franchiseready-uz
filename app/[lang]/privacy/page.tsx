import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "privacy"), alternates: alt(lang, `/privacy`) };
}

export default async function Privacy({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <PageHead lang={lang} title={t(lang, "privacy")} />
      <section className="band"><div className="w prose">
        <p>{tx(lang, "Yakuniy matnni yurist tayyorlaydi va Oʻzbekistonning shaxsiy maʼlumotlar toʻgʻrisidagi qonunchiligiga moslashtiradi.")}</p>
        <h2>{tx(lang, "Qanday maʼlumot yigʻiladi")}</h2><p>{tx(lang, "Formalarda siz kiritgan ism, telefon, email va izoh; sahifa manzili va UTM-belgilar.")}</p>
        <h2>{tx(lang, "Nima uchun")}</h2><p>{tx(lang, "Arizangizga javob berish, baholash, aʼzolik va xizmatlar boʻyicha bogʻlanish.")}</p>
        <h2>{tx(lang, "Qayerda saqlanadi")}</h2><p>{tx(lang, "Arizalar qonunchilik talablariga mos tarzda saqlanadi va uchinchi shaxslarga berilmaydi.")}</p>
        <h2>{tx(lang, "Sizning huquqlaringiz")}</h2><p>{tx(lang, "Maʼlumotlaringizni oʻchirishni soʻrash uchun")} {dl(lang).CONTACT.email}{lang === "uz" ? " manziliga yozing." : "."}</p>
      </div></section>
    </>
  );
}
