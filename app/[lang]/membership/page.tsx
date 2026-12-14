import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { Note, PageHead, TrnNotice } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "membership"), description: "FSA a'zolik turlari: franchayzer, investor va hamkor. Afzalliklar va qabul bosqichlari.", alternates: { canonical: `/${lang}/membership` } };
}

const TIERS: [string, string, string[], boolean][] = [
  ["Franchayzer", "Franshiza sotayotgan brendlar", ["Standart bo'yicha baholash", "Reytingda brend sahifasi", "Sertifikatlashda chegirma", "Yopiq seminarlar va tadqiqot"], false],
  ["Investor", "Franshiza sotib olmoqchi bo'lganlar", ["Franshizalar bo'yicha chuqur tekshiruv", "Sertifikatlangan brendlar bilan uchrashuvlar", "Tadqiqotning to'liq ma'lumotlari", "Shartnoma bo'yicha maslahat"], true],
  ["Hamkor", "Yuristlar, banklar, konsultantlar", ["Hamkorlar sahifasida ko'rinish", "Tadbirlarda ishtirok va spikerlik", "Qo'shma dasturlar", "A'zolarga tavsiya etilish"], false],
];

export default async function Membership({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "membership")} lead="FSA a'zolari standartni birga rivojlantiradi, tadqiqotlarga birinchi bo'lib ega bo'ladi va hamjamiyatdan foydalanadi." />
      <section className="band"><div className="w">
        <div className="grid g3">
          {TIERS.map(([h, p, l, pop]) => (
            <div key={h} className={`card tier${pop ? " pop" : ""}`}>
              {pop && <span className="chip o rib">Ommabop</span>}
              <h3 style={{ fontSize: 26 }}>{h}</h3><p style={{ margin: 0 }}>{p}</p>
              <div className="pr">Kelishiladi</div>
              <ul>{l.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className={`btn ${pop ? "b1" : "b3"}`} href="#form">{t(lang, "apply")}</a>
            </div>
          ))}
        </div>
        <Note>Narxlar ochiq ko&apos;rsatilishi buyurtmachi bilan kelishiladi.</Note>
      </div></section>
      <section className="band soft"><div className="w"><div className="sh"><h2>Qabul qilish bosqichlari</h2></div>
        <div className="steps">
          {[["Ariza", "Saytdagi formani to'ldirasiz."], ["Suhbat", "Menejer 1 ish kunida bog'lanadi va hujjatlarni so'raydi."], ["Ko'rib chiqish", "Kengash arizani 5 ish kunida ko'rib chiqadi."], ["A'zolik", "Shartnoma, a'zolik guvohnomasi va reestrga kiritish."]].map(([h, p], i) => (
            <div key={h}><span className="sn">{i + 1}</span><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div></div></section>
      <section className="band" id="form"><div className="w formwrap">
        <div><div className="kick">{t(lang, "apply")}</div><h2>A&apos;zolik uchun ariza</h2><p className="lead">Ariza Telegram va emailga darhol yetadi.</p></div>
        <div className="fbox"><LeadForm lang={lang} source="A'zolik" variant="membership" /></div>
      </div></section>
    </>
  );
}
