import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplyButton } from "@/components/Apply";
import { CompareButton } from "@/components/Compare";
import { Radar, Roi } from "@/components/Deep";
import { BrandCard, Crumb, Grade, JsonLd, Note, Ring, TrnNotice } from "@/components/ui";
import { getFranchise, usd, usdOne, dl } from "@/lib/data";
import { LANGS, SITE, type Lang, t } from "@/lib/i18n";
import { tx, unit } from "@/lib/tx";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => dl(lang).FRANCHISES.map((f) => ({ lang, id: f.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; id: string }> }): Promise<Metadata> {
  const { lang, id } = await params;
  const f = getFranchise(id, lang);
  if (!f) return {};
  return {
    title: { uz: `${f.n} franshizasi: MOS-F bahosi ${f.sc}/100`, ru: `Франшиза ${f.n}: оценка MOS-F ${f.sc}/100`, en: `${f.n} franchise: MOS-F score ${f.sc}/100` }[lang],
    description: {
      uz: `${f.n} (${f.s}) franshizasi FSA standarti boʻyicha ${f.sc} ball oldi. Investitsiya ${usd(f.inv, lang)}, qoplanish ${f.pay} oy, ${f.loc} ta nuqta.`,
      ru: `Франшиза ${f.n} (${f.s}) получила ${f.sc} баллов по стандарту FSA. Инвестиции ${usd(f.inv, lang)}, окупаемость ${f.pay} мес., точек: ${f.loc}.`,
      en: `${f.n} (${f.s}) scored ${f.sc} on the FSA standard. Investment ${usd(f.inv, lang)}, payback ${f.pay} months, ${f.loc} outlets.`,
    }[lang],
    alternates: { canonical: `/${lang}/rating/${f.id}` },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ lang: Lang; id: string }> }) {
  const { lang, id } = await params;
  const f = getFranchise(id, lang);
  if (!f) notFound();
  const rat = f.cs.map((v, i) => [i, v / dl(lang).CRIT[i].w] as const);
  const pros = rat.slice().sort((a, b) => b[1] - a[1]).slice(0, 3).filter((x) => x[1] >= 0.8);
  const cons = rat.slice().sort((a, b) => a[1] - b[1]).slice(0, 3).filter((x) => x[1] < 0.75);
  const C = dl(lang).CRIT;
  const peers = dl(lang).FRANCHISES.filter((x) => x.s === f.s && x !== f);
  const pool = peers.length ? peers : dl(lang).FRANCHISES.filter((x) => x !== f);
  const avg = C.map((c, i) => pool.reduce((a, x) => a + x.cs[i] / c.w, 0) / pool.length);
  const roy = f.roy.trim();
  const preset = { name: f.n, inv: Math.round((f.inv[0] + f.inv[1]) / 2), payClaim: f.pay, ...(roy.endsWith("%") ? { royPct: parseFloat(roy) / 100 } : { royFixed: (parseFloat(roy.replace(/[^0-9.]/g, "")) || 0) / 1000 }) };
  const sim = [...dl(lang).FRANCHISES.filter((x) => x !== f && x.s === f.s), ...dl(lang).FRANCHISES.filter((x) => x !== f && x.s !== f.s)].slice(0, 3);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Review",
        itemReviewed: { "@type": "Organization", name: f.n },
        author: { "@type": "Organization", name: tx(lang, "FSA — Franshiza Standartlari Assotsiatsiyasi") },
        reviewRating: { "@type": "Rating", ratingValue: f.sc, bestRating: 100, worstRating: 0 },
        url: `${SITE}/${lang}/rating/${f.id}`,
      }} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t(lang, "home"), item: `${SITE}/${lang}` },
          { "@type": "ListItem", position: 2, name: t(lang, "rating"), item: `${SITE}/${lang}/rating` },
          { "@type": "ListItem", position: 3, name: f.n },
        ],
      }} />
      <TrnNotice lang={lang} />
      <section className="ph-h">
        <div className="w">
          <Crumb lang={lang} trail={[[t(lang, "rating"), "/rating"], [f.n]]} />
          <div className="bhead">
            <div>
              <span className="blogo">{f.ini}</span>
              <h1 style={{ marginBottom: ".25em" }}>{f.n}</h1>
              <p className="lead" style={{ marginBottom: 18 }}>{f.s} · {f.c} · {{ uz: `${f.y}-yildan beri`, ru: `с ${f.y} года`, en: `since ${f.y}` }[lang]}</p>
              <div className="btns" style={{ alignItems: "center" }}>
                <Grade f={f} lang={lang} />
                <span className="mut sm">{f.no ? { uz: `Sertifikat ${f.no} · ${f.v} gacha`, ru: `Сертификат ${f.no} · до ${f.v}`, en: `Certificate ${f.no} · valid to ${f.v}` }[lang] : tx(lang, "Sertifikat berilmagan")}</span>
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <Ring f={f} xl />
              <div className="mut sm" style={{ marginTop: 10 }}>{tx(lang, "FSA bahosi")} · 2026</div>
            </div>
          </div>
        </div>
      </section>
      <section className="band" style={{ paddingBottom: 0 }}>
        <div className="w">
          <div className="kv">
            <div><span>{tx(lang, "Investitsiya")}</span><b>{usd(f.inv, lang)}</b></div>
            <div><span>{tx(lang, "Paushal")}</span><b>{usdOne(f.fee, lang)}</b></div>
            <div><span>{tx(lang, "Royalti")}</span><b>{f.roy}</b></div>
            <div><span>{tx(lang, "Qoplanish")}</span><b>{f.pay} {unit(lang, "mo")}</b></div>
            <div><span>{tx(lang, "Nuqtalar")}</span><b>{f.loc}</b><em>+{f.gr}%</em></div>
            <div><span>{tx(lang, "Yopilgan (yil)")}</span><b>{f.cl}</b></div>
          </div>
          <Note>{tx(lang, "Raqamlar franchayzor hujjatlari va FSA auditi asosida ·")} {t(lang, "sample")}</Note>
        </div>
      </section>
      <section className="band">
        <div className="w">
          <div className="sh"><div><div className="kick">{tx(lang, "Brend profili")}</div><h2>{tx(lang, "Soha oʻrtachasi bilan solishtirish")}</h2></div></div>
          <Radar lang={lang} name={f.n} sector={f.s} labels={C.map((c) => c.t)} brand={f.cs.map((v, i) => v / C[i].w)} avg={avg} />
        </div>
      </section>
      <section className="band soft">
        <div className="w">
          <div className="sh"><div><div className="kick">{tx(lang, "Franchayzi kalkulyatori")}</div><h2>{tx(lang, "Bu franshiza sizga qancha vaqtda qoplanadi?")}</h2></div></div>
          <Roi lang={lang} preset={preset} />
        </div>
      </section>
      <section className="band">
        <div className="w grid g2" style={{ gap: "clamp(28px,5vw,72px)", alignItems: "start" }}>
          <div>
            <h2>{tx(lang, "Mezonlar boʻyicha ball")}</h2>
            <p className="mut">{tx(lang, "Har bir mezon oʻz vazniga ega, jami 100 ball.")} <Link className="lnk" href={`/${lang}/standards`}>{tx(lang, "Mezonlar haqida")}</Link></p>
            <div className="bars">
              {f.cs.map((v, i) => (
                <div key={i} className={`bar${v / dl(lang).CRIT[i].w >= 0.9 ? " top" : ""}`}>
                  <span>{dl(lang).CRIT[i].t}</span>
                  <span className="t"><i style={{ width: `${(v / dl(lang).CRIT[i].w) * 100}%` }} /></span>
                  <b>{v}/{dl(lang).CRIT[i].w}</b>
                </div>
              ))}
            </div>
          </div>
          <div className="grid" style={{ gap: 18 }}>
            <div className="card pc">
              <h3>{tx(lang, "Kuchli tomonlari")}</h3>
              {pros.length ? <ul>{pros.map(([i]) => <li key={i}>{dl(lang).CRIT[i].t}: {dl(lang).CRIT[i].d}</li>)}</ul> : <p>{tx(lang, "Ajralib turadigan kuchli tomon aniqlanmadi.")}</p>}
            </div>
            <div className="card pc neg">
              <h3>{tx(lang, "Eʼtibor berish kerak")}</h3>
              {cons.length ? <ul>{cons.map(([i, r]) => <li key={i}>{dl(lang).CRIT[i].t}: {Math.round(r * 100)}{tx(lang, "% — franchayzordan qoʻshimcha hujjat soʻrang.")}</li>)}</ul> : <p>{tx(lang, "Jiddiy zaif tomon aniqlanmadi.")}</p>}
            </div>
            <div className="btns">
              <ApplyButton source={`${f.n} — brend sahifasi`} title={`${f.n} — franchayzer bilan bogʻlanish`}>{tx(lang, "Franchayzor bilan bogʻlanish")}</ApplyButton>
              <CompareButton id={f.id} label={t(lang, "compare")} big />
            </div>
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="w">
          <div className="sh"><h2>{tx(lang, "Oʻxshash franshizalar")}</h2><Link className="lnk" href={`/${lang}/rating`}>{tx(lang, "Reyting →")}</Link></div>
          <div className="grid g3">{sim.map((x) => <BrandCard key={x.id} f={x} lang={lang} />)}</div>
        </div>
      </section>
    </>
  );
}
