import type { Metadata } from "next";
import { Quiz } from "@/components/Client";
import { Roi } from "@/components/Deep";
import { CheckHero, CheckSide } from "@/components/Inner";
import { Note } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "check"), description: tx(lang, "Franshizani sotib olishdan oldin 10 ta savolga javob bering va FSA mezonlariga qanchalik mos ekanini bilib oling."), alternates: alt(lang, `/check`) };
}

export default async function Check({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <CheckHero lang={lang} />
      <section className="band" id="test"><div className="w ip-qz"><div><div className="quiz ip-qbox"><Quiz lang={lang} /></div><Note>{tx(lang, "Natija umumiy maʼlumot uchun: rasmiy MOS-F bahosi ham, investitsiya tavsiyasi ham emas.")}</Note></div><CheckSide lang={lang} /></div></section>
      <section className="band soft" id="roi"><div className="w">
        <div className="sh"><div><div className="kick">{tx(lang, "Franchayzi kalkulyatori")}</div><h2>{tx(lang, "Investitsiyangiz qancha vaqtda qaytadi?")}</h2></div></div>
        <Roi lang={lang} />
      </div></section>
    </>
  );
}
