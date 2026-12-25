import type { Metadata } from "next";
import Link from "next/link";
import { ApplyButton } from "@/components/Apply";
import { BrandCard, LevelScale, PageHead, ScoreNote } from "@/components/ui";
import { dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { SHEETS } from "@/lib/sheets";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: t(lang, "rating"),
    description: tx(lang, "Oʻzbekiston franshizalarining mustaqil reytingi: 10 mezon, 100 ballik baholash, investitsiya, qoplanish muddati va sertifikat."),
    alternates: alt(lang, `/rating`),
  };
}

const GK = ["A", "B", "C", "X"];

export default async function RatingPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const L = dl(lang).LEVELS, F = dl(lang).FRANCHISES;
  return (
    <>
      <PageHead cls="rk-h" lang={lang} title={t(lang, "rating")} lead={tx(lang, "Bu yerda FSA mustaqil baholashidan oʻtgan franshizalar eʼlon qilinadi: ball qancha yuqori boʻlsa, franshiza standartga shuncha mos.")} />
      <section className="band rk-band">
        <div className="w">
          {F.length > 0 ? <><div className="grid g3">{F.map((f, i) => <BrandCard key={f.id} f={f} lang={lang} rank={i + 1} />)}</div><ScoreNote lang={lang} /></> : (
          <div className="rk-empty">
            <div className="rk-e-l">
              <span className="rk-e-k"><i />{tx(lang, "Reyting shakllanmoqda")}</span>
              <h2>{tx(lang, "Birinchi natijalar shu yerda eʼlon qilinadi")}</h2>
              <p>{tx(lang, "Sertifikat olgan brend reyting va reyestrda majburiy koʻrsatiladi: ball, daraja va baholangan sana. Sertifikat olmagan brendning natijasi ochiqlanmaydi.")}</p>
              <div className="rk-e-b">
                <ApplyButton className="btn b1 arrow" source={tx("uz", "Reyting sahifasi")} sheet={SHEETS.ratingEval} title={tx(lang, "Brendni baholash")}>{tx(lang, "Brendimni baholatish")}</ApplyButton>
                <Link className="btn b2" href={`/${lang}/verify`}>{tx(lang, "Sertifikatni tekshirish")}</Link>
              </div>
            </div>
            <ol className="rk-e-s">
              {[
                [tx(lang, "Ariza"), tx(lang, "Franchayzor baholashga ariza qoldiradi")],
                [tx(lang, "Baholash"), tx(lang, "Hujjatlar tahlili va joyida audit: 10 mezon, 100 ball")],
                [tx(lang, "Eʼlon"), tx(lang, "Sertifikat olgan brend reyting va reyestrga kiritiladi")],
              ].map(([h, p], i) => (
                <li key={h}><em>{String(i + 1).padStart(2, "0")}</em><div><b>{h}</b>{" "}<small>{p}</small></div></li>
              ))}
            </ol>
          </div>
          )}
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
              </li>
            ))}
          </ol>
          <LevelScale lang={lang} />
          <ScoreNote lang={lang} />
          <div className="rk-cta">
            <div>
              <h3>{tx(lang, "Reytingga birinchilardan boʻlib kiring")}</h3>
              <p>{tx(lang, "Baholashdan oʻting — franchayzilar sizni ball va daraja orqali topadi.")}</p>
            </div>
            <ApplyButton source={tx(lang, "Reyting sahifasi")} sheet={SHEETS.ratingEval} title={tx(lang, "Brendni baholash")}>{tx(lang, "Brendimni baholatish")} →</ApplyButton>
          </div>
        </div>
      </section>
    </>
  );
}
