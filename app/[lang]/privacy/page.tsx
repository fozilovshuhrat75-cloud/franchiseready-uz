import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "privacy"), alternates: { canonical: `/${lang}/privacy` } };
}

export default async function Privacy({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <PageHead lang={lang} title={t(lang, "privacy")} />
      <section className="band"><div className="w prose">
        <p>{tx(lang, "Yakuniy matnni yurist tayyorlaydi va Özbekistonning şaxsiy maʼlumotlar töğrisidagi qonunçiligiga moslaştiradi.")}</p>
        <h2>{tx(lang, "Qanday maʼlumot yiğiladi")}</h2><p>{tx(lang, "Formalarda siz kiritgan ism, telefon, email va izoh; sahifa manzili va UTM-belgilar.")}</p>
        <h2>{tx(lang, "Nima uçun")}</h2><p>{tx(lang, "Arizangizga javob beriş, baholaş, aʼzolik va xizmatlar böyiça boğlaniş.")}</p>
        <h2>{tx(lang, "Qayerda saqlanadi")}</h2><p>{tx(lang, "Arizalar qonunçilik talablariga mos tarzda saqlanadi va uçinçi şaxslarga berilmaydi.")}</p>
        <h2>{tx(lang, "Sizning huquqlaringiz")}</h2><p>{tx(lang, "Maʼlumotlaringizni öçirişni söraş uçun")} {dl(lang).CONTACT.email}{lang === "uz" ? " manziliga yozing." : "."}</p>
      </div></section>
    </>
  );
}
