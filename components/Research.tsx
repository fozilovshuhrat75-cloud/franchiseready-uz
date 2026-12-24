"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ApplyButton } from "@/components/Apply";
import { BgVideo } from "@/components/Cinema";
import { CopyBox, Share } from "@/components/Client";
import type { Lang } from "@/lib/i18n";
import { media } from "@/lib/media";
import { tx } from "@/lib/tx";
import "../app/fix17.css";
import "../app/fix26.css";
import { fnum, RESEARCH } from "@/lib/data";
import { useSeen } from "@/lib/seen";
import { SHEETS } from "@/lib/sheets";

type R = typeof RESEARCH;

/* counts up to n on first view; keeps locale formatting (95 718 / 44,1) */
function Count({ n, lang, on, suf = "" }: { n: number; lang: Lang; on: boolean; suf?: string }) {
  const dec = n % 1 ? 1 : 0;
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!on) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(n); return; }
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setV(n * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step); else setV(n);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [on, n]);
  return <span className="rs-num">{fnum(lang, on ? v : 0, dec)}{suf}</span>;
}

const DONUT = ["#ff5200", "#333dec", "#ffc627", "#3a3a37", "#c4c4bf"];

export function ResearchPage({ lang, R }: { lang: Lang; R: R }) {
  const y = R.year;
  const title = `${tx(lang, "Oʻzbekiston franshiza bozori")} ${y}`;
  const f = (n: number, d?: number) => fnum(lang, n, d);
  const src = <p className="rs-src">{tx(lang, "FSA tadqiqoti, dekabr 2026")}</p>;

  const [kRef, kOn] = useSeen<HTMLDivElement>();
  const [gRef, gOn] = useSeen<HTMLDivElement>();
  const [sRef, sOn] = useSeen<HTMLDivElement>();
  const [dRef, dOn] = useSeen<HTMLDivElement>();
  const [sec, setSec] = useState(0);
  const S = R.sectors[sec];
  const sMax = Math.max(...R.sectors.map((x) => x[1]));
  const fMax = R.funnel[0][1];

  let acc = 0;
  const conic = R.branches.map(([, p], i) => { const a = acc; acc += p; return `${DONUT[i]} ${a}% ${acc}%`; }).join(",");
  const [loc, frn, unk] = R.origin;
  const total = loc[2] + frn[2] + unk[2];

  const toc: [string, string][] = [
    ["raqamlar", tx(lang, "Asosiy raqamlar")], ["tuzilish", tx(lang, "Bozor tuzilishi")], ["sohalar", tx(lang, "Sohalar")],
    ["tarmoq", tx(lang, "Tarmoqlar va kelib chiqish")], ["xulosa", tx(lang, "Franchayzilar uchun xulosa")], ["metodika", tx(lang, "Metodika")],
  ];

  return (
    <>
      {/* hero */}
      <section className="cx rs-hero">
        <BgVideo src={media("uz-map.mp4")} poster={media("uz-map.jpg")} className="rs-vid" />
        <div className="w rs-hg">
          <div className="rs-hl">
            <div className="kick">{tx(lang, "FSA tadqiqoti")} · {y}</div>
            <h1>{title}</h1>
            <p className="rs-lead">{R.summary}</p>
            <div className="rs-meta">
              {R.chips.map(([n, l]) => <span key={l}><b>{f(n)}</b> {l}</span>)}
              <span><b>{R.asOf.split(" ")[0]}</b> {R.asOf.split(" ").slice(1).join(" ")}</span>
            </div>
            <div className="rs-btns">
              <ApplyButton className="pill pw" source={`Tadqiqot PDF ${y}`} sheet={SHEETS.researchPdf} title={`${title} — PDF`} gate="tadqiqot">{tx(lang, "PDF yuklab olish")}<span aria-hidden="true">↓</span></ApplyButton>
              <a className="pill pg" href="#raqamlar">{tx(lang, "Raqamlarni koʻrish")}</a>
            </div>
          </div>
          <nav className="rs-toc" aria-label={tx(lang, "Mundarija")}>
            <div className="rs-toc-h"><span>{tx(lang, "Mundarija")}</span><em>{y}</em></div>
            <ol>
              {toc.map(([id, l], i) => (
                <li key={id}><a href={`#${id}`}><i>{String(i + 1).padStart(2, "0")}</i><span>{l}</span><b aria-hidden="true">→</b></a></li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      {/* 01 key numbers */}
      <section className="rs-sec" id="raqamlar">
        <div className="w">
          <div className="rs-head"><i>01</i><div><h2>{tx(lang, "Asosiy raqamlar")}</h2><p>{tx(lang, "Bozorning bugungi holati yetti koʻrsatkichda.")}</p></div></div>
          <div className="rs-kpis" ref={kRef}>
            {R.kpis.map(([n, suf, l, h], i) => (
              <div key={l} className={`rs-k${h ? " hl" : ""}`} style={{ "--d": i } as React.CSSProperties}>
                <b><Count n={n} suf={suf} lang={lang} on={kOn} /></b><span>{l}</span>
              </div>
            ))}
          </div>
          {src}
        </div>
      </section>

      {/* 02 market structure */}
      <section className="rs-sec rs-dark" id="tuzilish">
        <div className="w">
          <div className="rs-head"><i>02</i><div><h2>{tx(lang, "Bozor tuzilishi")}</h2><p>{tx(lang, "Bozor katta, lekin franshizaga tayyor tarmoqlar oz.")}</p></div></div>
          <div className="rs-grow">
            <div className="rs-gstats">
              {R.funnel.slice(0, 3).map(([nm, n, suf], i) => (
                <div key={nm}><b className={i ? "" : "o"}>{f(n)}{suf}</b><span>{i === 0 ? tx(lang, "faol brend") : `${tx(lang, i === 1 ? "3+ nuqtali tarmoq" : "5+ nuqtali tarmoq")} · ${f((n / fMax) * 100, 1)}%`}</span></div>
              ))}
            </div>
            <div className={`rs-fun${gOn ? " on" : ""}`} ref={gRef}>
              <div className="rs-fun-tag"><b>{f(R.funnel[3][1])}{R.funnel[3][2]}</b><span>{tx(lang, "franshiza brendi")}</span></div>
              <div className="rs-fun-cols">
                {R.funnel.map(([nm, n, suf, note, short], i) => (
                  <div key={nm} className={i === 3 ? "fr" : ""} title={`${nm}: ${f(n)}${suf} — ${note}`}>
                    <i style={{ height: `${Math.max(5, Math.sqrt(n / fMax) * 100)}%`, "--d": i } as React.CSSProperties} />
                    <span>{short}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {src}
        </div>
      </section>

      {/* 03 sectors */}
      <section className="rs-sec" id="sohalar">
        <div className="w">
          <div className="rs-head"><i>03</i><div><h2>{tx(lang, "Sohalar")}</h2><p>{tx(lang, "Franshiza bilan ishlaydigan tarmoqlarning deyarli yarmi ovqatlanish sohasida.")}</p></div></div>
          <div className={`rs-sg${sOn ? " on" : ""}`} ref={sRef}>
            <div className="rs-slist" role="tablist" aria-label={tx(lang, "Sohalar")}>
              {R.sectors.map(([n, share], i) => (
                <button type="button" role="tab" aria-selected={i === sec} key={n} onClick={() => setSec(i)} style={{ "--d": i } as React.CSSProperties}>
                  <span className="n">{n}</span>
                  <span className="t"><i style={{ width: `${(share / sMax) * 100}%` }} /></span>
                  <b>{f(share, 1)}%</b>
                </button>
              ))}
            </div>
            <div className="rs-sd" key={sec}>
              <div className="rs-sd-top"><span>{tx(lang, "Tanlangan soha")}</span><h3>{S[0]}</h3></div>
              <div className="rs-sd-g rs-sd4">
                <div><b className="o">{f(S[1], 1)}%</b><span>{tx(lang, "franshiza tarmoqlari ichidagi ulushi")}</span></div>
                <div><b>{f(S[2])}</b><span>{tx(lang, "franshiza bilan ishlaydigan tarmoq")}</span></div>
                <div><b>{f(S[3])}</b><span>{tx(lang, "sohadagi brendlar")}</span></div>
                <div><b>{f(S[4])}</b><span>{tx(lang, "3+ nuqtali tarmoqlar")}</span></div>
              </div>
            </div>
          </div>
          <p className="rs-src">{tx(lang, "Ulush — franshiza bilan ishlaydigan 3+ nuqtali 111 ta tarmoq ichida.")} {tx(lang, "FSA tadqiqoti, dekabr 2026")}</p>
        </div>
      </section>

      {/* 04 networks + origin */}
      <section className="rs-sec rs-soft" id="tarmoq">
        <div className="w">
          <div className="rs-head"><i>04</i><div><h2>{tx(lang, "Tarmoqlar va kelib chiqish")}</h2><p>{tx(lang, "Brendlarning aksariyati bitta nuqtali, franshiza brendlarining esa uchdan ikkisi xorijiy.")}</p></div></div>
          <div className={`rs-net${dOn ? " on" : ""}`} ref={dRef}>
            <div className="rs-card rs-donut">
              <h3>{tx(lang, "Brendlar nuqtalar soni boʻyicha")}</h3>
              <div className="rs-dw">
                <div className="rs-d" style={{ background: `conic-gradient(${conic})` }}><span><b>{R.multi}%</b><small>{tx(lang, "2+ nuqta")}</small></span></div>
                <ul>{R.branches.map(([n, p, c], i) => <li key={n} title={`${f(c)} ${tx(lang, "brend")}`}><i style={{ background: DONUT[i] }} /><span>{n}</span><b>{f(p, 1)}%</b></li>)}</ul>
              </div>
            </div>
            <div className="rs-card rs-splits">
              <h3>{tx(lang, "Franshiza brendlarining kelib chiqishi")}</h3>
              <div className="rs-split">
                <div className="rs-sl"><span>{loc[0]} <b>{loc[1]}%</b> · {loc[2]}</span><span>{frn[0]} <b className="bl">{frn[1]}%</b> · {frn[2]}</span></div>
                <div className="rs-sb rs-sb3"><i className="a" style={{ width: `${loc[1]}%` }} /><i className="c" style={{ width: `${unk[1]}%` }} /><i className="b" style={{ width: `${frn[1]}%` }} /></div>
                <div className="rs-sl rs-sl2"><span>{tx(lang, "Kelib chiqishi aniqlanmagan")} <b>{unk[1]}%</b> · {unk[2]}</span><span>{tx(lang, "Jami")} <b className="bl">{total}</b></span></div>
              </div>
              <p className="rs-note">{R.netNote}</p>
            </div>
          </div>
          {src}
        </div>
      </section>

      {/* 05 takeaways */}
      <section className="rs-sec" id="xulosa">
        <div className="w">
          <div className="rs-head"><i>05</i><div><h2>{tx(lang, "Franchayzilar uchun xulosa")}</h2><p>{tx(lang, "Raqamlar amalda nimani anglatadi.")}</p></div></div>
          <div className="rs-take">
            {R.take.map(([n, suf, h, p, cta, path]) => (
              <Link key={h} href={`/${lang}${path}`} className="rs-t">
                <em>{f(n)}{suf}</em>
                <h3>{h}</h3>
                <p>{p}</p>
                <span>{cta} →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 06 methodology + cite */}
      <section className="rs-sec rs-soft" id="metodika">
        <div className="w">
          <div className="rs-head"><i>06</i><div><h2>{tx(lang, "Metodika")}</h2><p>{tx(lang, "Raqamlar qanday hisoblangan.")}</p></div></div>
          <div className="rs-meth rs-meth3">
            {R.meth.map(([h, p], i) => <div key={h} className="rs-card"><b>{String(i + 1).padStart(2, "0")}</b><h3>{h}</h3><p>{p}</p></div>)}
          </div>
          <div className="rs-cite" id="cite">
            <div className="rs-card">
              <h3>{tx(lang, "OAV va bloggerlar uchun")}</h3>
              <p>{tx(lang, "Raqamlardan foydalanganda manbani koʻrsating.")}</p>
              <CopyBox lang={lang} text={`${tx(lang, "Manba: FSA, Oʻzbekiston franshiza bozori tadqiqoti,")} ${y}`} />
              <div className="rs-share"><Share title={`${title} — FSA`} path={`/${lang}/research/${y}`} /></div>
            </div>
            <div className="rs-card rs-pdf">
              <span className="rs-pdf-k">PDF · {y}</span>
              <h3>{tx(lang, "Toʻliq hisobotni yuklab oling")}</h3>
              <p>{tx(lang, "Barcha grafiklar, sohalar kesimi va metodika bir faylda.")}</p>
              <ApplyButton className="btn b1 arrow" source={`Tadqiqot PDF ${y}`} sheet={SHEETS.researchPdf} title={`${title} — PDF`} gate="tadqiqot">{tx(lang, "PDF yuklab olish")}</ApplyButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
