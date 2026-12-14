import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { Note, PageHead, TrnNotice } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";
import { loc, tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "membership"), description: tx(lang, "FSA aʼzolik turlari: françayzer, investor va hamkor. Afzalliklar va qabul bosqiçlari."), alternates: { canonical: `/${lang}/membership` } };
}

const TIERS: [string, string, string[], boolean][] = [
  ["Françayzer", "Franşiza sotayotgan brendlar", ["Standart böyiça baholaş", "Reytingda brend sahifasi", "Sertifikatlaşda çegirma", "Yopiq seminarlar va tadqiqot"], false],
  ["Investor", "Franşiza sotib olmoqçi bölganlar", ["Franşizalar böyiça çuqur tekşiruv", "Sertifikatlangan brendlar bilan uçraşuvlar", "Tadqiqotning töliq maʼlumotlari", "Şartnoma böyiça maslahat"], true],
  ["Hamkor", "Yuristlar, banklar, konsultantlar", ["Hamkorlar sahifasida köriniş", "Tadbirlarda iştirok va spikerlik", "Qöşma dasturlar", "Aʼzolarga tavsiya etiliş"], false],
];

export default async function Membership({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "membership")} lead={tx(lang, "FSA aʼzolari standartni birga rivojlantiradi, tadqiqotlarga birinçi bölib ega böladi va hamjamiyatdan foydalanadi.")} />
      <section className="band"><div className="w">
        <div className="grid g3">
          {loc(lang, TIERS).map(([h, p, l, pop]) => (
            <div key={h} className={`card tier${pop ? " pop" : ""}`}>
              {pop && <span className="chip o rib">{tx(lang, "Ommabop")}</span>}
              <h3 style={{ fontSize: 26 }}>{h}</h3><p style={{ margin: 0 }}>{p}</p>
              <div className="pr">{tx(lang, "Kelişiladi")}</div>
              <ul>{l.map((x) => <li key={x}>{x}</li>)}</ul>
              <a className={`btn ${pop ? "b1" : "b3"}`} href="#form">{t(lang, "apply")}</a>
            </div>
          ))}
        </div>
        <Note>{tx(lang, "Narxlar oçiq körsatilişi buyurtmaçi bilan kelişiladi.")}</Note>
      </div></section>
      <section className="band soft"><div className="w"><div className="sh"><h2>{tx(lang, "Qabul qiliş bosqiçlari")}</h2></div>
        <div className="steps">
          {[[tx(lang, "Ariza"), tx(lang, "Saytdagi formani töldirasiz.")], [tx(lang, "Suhbat"), tx(lang, "Menejer 1 iş kunida boğlanadi va hujjatlarni söraydi.")], [tx(lang, "Körib çiqiş"), tx(lang, "Kengaş arizani 5 iş kunida körib çiqadi.")], [tx(lang, "Aʼzolik"), tx(lang, "Şartnoma, aʼzolik guvohnomasi va reestrga kiritiş.")]].map(([h, p], i) => (
            <div key={h}><span className="sn">{i + 1}</span><h3>{h}</h3><p>{p}</p></div>
          ))}
        </div></div></section>
      <section className="band" id="form"><div className="w formwrap">
        <div><div className="kick">{t(lang, "apply")}</div><h2>{tx(lang, "Aʼzolik uçun ariza")}</h2><p className="lead">{tx(lang, "Ariza Telegram va emailga darhol yetadi.")}</p></div>
        <div className="fbox"><LeadForm lang={lang} source={tx(lang, "Aʼzolik")} variant="membership" /></div>
      </div></section>
    </>
  );
}
