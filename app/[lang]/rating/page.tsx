import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Catalog, RatingStats } from "@/components/Rating";
import { ApplyButton } from "@/components/Apply";
import { PageHead } from "@/components/ui";
import { dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: t(lang, "rating"),
    description: tx(lang, "Oʻzbekiston franshizalarining mustaqil reytingi: 10 mezon, 100 ballik baholash, investitsiya, qoplanish muddati va sertifikat."),
    alternates: { canonical: `/${lang}/rating` },
  };
}

const GK = ["A", "B", "C", "X"];

export default async function RatingPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const L = dl(lang).LEVELS;
  return (
    <>
      <PageHead cls="rk-h" lang={lang} title={t(lang, "rating")} lead={tx(lang, "Oʻzbekiston franshizalari mustaqil baholangan: ball qancha yuqori boʻlsa, franshiza shuncha ishonchli. Oʻzingizga mosini tanlang va 3 tagachasini yonma-yon solishtiring.")}>
        <RatingStats lang={lang} />
      </PageHead>
      <section className="band rk-band">
        <div className="w">
          <Suspense><Catalog lang={lang} /></Suspense>
          <p className="rk-note">{t(lang, "sample")}{tx(lang, ": brendlar va ballar shartli, haqiqiy reyting emas.")}</p>
        </div>
      </section>
      <section className="band rk-how">
        <div className="w">
          <div className="rk-how-h">
            <div>
              <div className="kick">{tx(lang, "Ball qanday hisoblanadi")}</div>
              <h2>{tx(lang, "Daraja — bu 100 ballik tekshiruv natijasi")}</h2>
            </div>
            <Link className="lnk" href={`/${lang}/standards`}>{tx(lang, "10 mezonni batafsil koʻrish →")}</Link>
          </div>
          <ol className="rk-lv">
            {L.map((l, i) => (
              <li key={l.g} className={`g${GK[i]}`}>
                <span className="rk-lv-g">{l.g}</span>
                <b>{l.n}</b>
                <small>{l.r}</small>
                <p>{l.d}</p>
                <Link href={`/${lang}/rating?g=${GK[i]}`}>{tx(lang, "Bu darajadagilar →")}</Link>
              </li>
            ))}
          </ol>
          <div className="rk-cta">
            <div>
              <h3>{tx(lang, "Brendingiz reytingda yoʻqmi?")}</h3>
              <p>{tx(lang, "Baholashdan oʻting — franchayzilar sizni ball va daraja orqali topadi.")}</p>
            </div>
            <ApplyButton source={tx(lang, "Reyting sahifasi")} title={tx(lang, "Brendni baholash")}>{tx(lang, "Brendimni baholatish")} →</ApplyButton>
          </div>
        </div>
      </section>
    </>
  );
}
