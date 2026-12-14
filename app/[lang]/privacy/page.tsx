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
        <p>Yakuniy matnni yurist tayyorlaydi va O&apos;zbekistonning shaxsiy ma&apos;lumotlar to&apos;g&apos;risidagi qonunchiligiga moslashtiradi.</p>
        <h2>Qanday ma&apos;lumot yig&apos;iladi</h2><p>Formalarda siz kiritgan ism, telefon, email va izoh; sahifa manzili va UTM-belgilar.</p>
        <h2>Nima uchun</h2><p>Arizangizga javob berish, baholash, a&apos;zolik va xizmatlar bo&apos;yicha bog&apos;lanish.</p>
        <h2>Qayerda saqlanadi</h2><p>Arizalar qonunchilik talablariga mos tarzda saqlanadi va uchinchi shaxslarga berilmaydi.</p>
        <h2>Sizning huquqlaringiz</h2><p>Ma&apos;lumotlaringizni o&apos;chirishni so&apos;rash uchun {CONTACT.email} manziliga yozing.</p>
      </div></section>
    </>
  );
}
