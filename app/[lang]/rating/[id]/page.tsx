import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ApplyButton } from "@/components/Apply";
import { CompareButton } from "@/components/Compare";
import { BrandCard, Crumb, Grade, JsonLd, Note, Ring, TrnNotice } from "@/components/ui";
import { CRIT, FRANCHISES, getFranchise, usd } from "@/lib/data";
import { LANGS, SITE, type Lang, t } from "@/lib/i18n";

export function generateStaticParams() {
  return LANGS.flatMap((lang) => FRANCHISES.map((f) => ({ lang, id: f.id })));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; id: string }> }): Promise<Metadata> {
  const { lang, id } = await params;
  const f = getFranchise(id);
  if (!f) return {};
  return {
    title: `${f.n} franşizasi: FSA bahosi ${f.sc}/100`,
    description: `${f.n} (${f.s}) franşizasi FSA standarti böyiça ${f.sc} ball oldi. Investitsiya ${usd(f.inv)}, qoplaniş ${f.pay} oy, ${f.loc} ta nuqta.`,
    alternates: { canonical: `/${lang}/rating/${f.id}` },
  };
}

export default async function BrandPage({ params }: { params: Promise<{ lang: Lang; id: string }> }) {
  const { lang, id } = await params;
  const f = getFranchise(id);
  if (!f) notFound();
  const rat = f.cs.map((v, i) => [i, v / CRIT[i].w] as const);
  const pros = rat.slice().sort((a, b) => b[1] - a[1]).slice(0, 3).filter((x) => x[1] >= 0.8);
  const cons = rat.slice().sort((a, b) => a[1] - b[1]).slice(0, 3).filter((x) => x[1] < 0.75);
  const sim = [...FRANCHISES.filter((x) => x !== f && x.s === f.s), ...FRANCHISES.filter((x) => x !== f && x.s !== f.s)].slice(0, 3);
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Review",
        itemReviewed: { "@type": "Organization", name: f.n },
        author: { "@type": "Organization", name: "FSA — Franşiza Standartlari Assotsiatsiyasi" },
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
              <p className="lead" style={{ marginBottom: 18 }}>{f.s} · {f.c} · {f.y}-yildan beri</p>
              <div className="btns" style={{ alignItems: "center" }}>
                <Grade f={f} />
                <span className="mut sm">{f.no ? `Sertifikat ${f.no} · ${f.v} gaça` : "Sertifikat berilmagan"}</span>
              </div>
            </div>
            <div style={{ textAlign: "center" }}>
              <Ring f={f} xl />
              <div className="mut sm" style={{ marginTop: 10 }}>FSA bahosi · 2026</div>
            </div>
          </div>
        </div>
      </section>
      <section className="band" style={{ paddingBottom: 0 }}>
        <div className="w">
          <div className="kv">
            <div><span>Investitsiya</span><b>{usd(f.inv)}</b></div>
            <div><span>Pauşal</span><b>${f.fee} ming</b></div>
            <div><span>Royalti</span><b>{f.roy}</b></div>
            <div><span>Qoplaniş</span><b>{f.pay} oy</b></div>
            <div><span>Nuqtalar</span><b>{f.loc}</b><em>+{f.gr}%</em></div>
            <div><span>Yopilgan (yil)</span><b>{f.cl}</b></div>
          </div>
          <Note>Raqamlar françayzer hujjatlari va FSA auditi asosida · {t(lang, "sample")}</Note>
        </div>
      </section>
      <section className="band">
        <div className="w grid g2" style={{ gap: "clamp(28px,5vw,72px)", alignItems: "start" }}>
          <div>
            <h2>Mezonlar böyiça ball</h2>
            <p className="mut">Har bir mezon öz vazniga ega, jami 100 ball. <Link className="lnk" href={`/${lang}/standards`}>Mezonlar haqida</Link></p>
            <div className="bars">
              {f.cs.map((v, i) => (
                <div key={i} className={`bar${v / CRIT[i].w >= 0.9 ? " top" : ""}`}>
                  <span>{CRIT[i].t}</span>
                  <span className="t"><i style={{ width: `${(v / CRIT[i].w) * 100}%` }} /></span>
                  <b>{v}/{CRIT[i].w}</b>
                </div>
              ))}
            </div>
          </div>
          <div className="grid" style={{ gap: 18 }}>
            <div className="card pc">
              <h3>Kuçli tomonlari</h3>
              {pros.length ? <ul>{pros.map(([i]) => <li key={i}>{CRIT[i].t}: {CRIT[i].d}</li>)}</ul> : <p>Ajralib turadigan kuçli tomon aniqlanmadi.</p>}
            </div>
            <div className="card pc neg">
              <h3>Eʼtibor beriş kerak</h3>
              {cons.length ? <ul>{cons.map(([i, r]) => <li key={i}>{CRIT[i].t}: {Math.round(r * 100)}% — françayzerdan qöşimça hujjat sörang.</li>)}</ul> : <p>Jiddiy zaif tomon aniqlanmadi.</p>}
            </div>
            <div className="btns">
              <ApplyButton source={`${f.n} — brend sahifasi`} title={`${f.n} — françayzer bilan boğlaniş`}>Françayzer bilan boğlaniş</ApplyButton>
              <CompareButton id={f.id} label={t(lang, "compare")} big />
            </div>
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="w">
          <div className="sh"><h2>Öxşaş franşizalar</h2><Link className="lnk" href={`/${lang}/rating`}>Reyting →</Link></div>
          <div className="grid g3">{sim.map((x) => <BrandCard key={x.id} f={x} lang={lang} />)}</div>
        </div>
      </section>
    </>
  );
}
