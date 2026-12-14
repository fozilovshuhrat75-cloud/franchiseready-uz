import type { Metadata } from "next";
import { PageHead } from "@/components/ui";
import { CONTACT } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";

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
        <p>Yakuniy matnni yurist tayyorlaydi va Özbekistonning şaxsiy maʼlumotlar töğrisidagi qonunçiligiga moslaştiradi.</p>
        <h2>Qanday maʼlumot yiğiladi</h2><p>Formalarda siz kiritgan ism, telefon, email va izoh; sahifa manzili va UTM-belgilar.</p>
        <h2>Nima uçun</h2><p>Arizangizga javob beriş, baholaş, aʼzolik va xizmatlar böyiça boğlaniş.</p>
        <h2>Qayerda saqlanadi</h2><p>Arizalar qonunçilik talablariga mos tarzda saqlanadi va uçinçi şaxslarga berilmaydi.</p>
        <h2>Sizning huquqlaringiz</h2><p>Maʼlumotlaringizni öçirişni söraş uçun {CONTACT.email} manziliga yozing.</p>
      </div></section>
    </>
  );
}
