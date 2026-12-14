"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ApplyButton } from "@/components/Apply";
import { BgVideo } from "@/components/Cinema";
import { CopyBox, Share } from "@/components/Client";
import { UzMap } from "@/components/UzMap";
import type { Lang } from "@/lib/i18n";
import { media } from "@/lib/media";
import { tx } from "@/lib/tx";
import "../app/fix17.css";

export type SectorStat = { n: string; share: number; rated: number; avg: number; pay: number; inv: number };
type R = {
  year: number; summary: string;
  kpis: [string, string, number][];
  sectors: [string, number][];
  branches: [string, number][];
  years: [string, number][];
};

/* fires once when the element first enters the viewport */
function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/* "3 200+" -> counts up to 3200 and keeps prefix/suffix */
function Count({ v, on }: { v: string; on: boolean }) {
  const m = v.match(/^([^\d]*)(\d(?:[\d\s]*\d)?)(.*)$/);
  const target = m ? parseInt(m[2].replace(/\s/g, ""), 10) : 0;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!on || !m) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(target); return; }
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      setN(Math.round(target * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on, target]);
  if (!m) return <>{v}</>;
  const s = (on ? n : 0).toLocaleString("ru-RU").replace(/ /g, " ");
  return <>{m[1]}{s}{m[3]}</>;
}

const DONUT = ["#ff5200", "#ff8a4c", "#ffc29b", "#5b5b57"];

export function ResearchPage({ lang, R, stats }: { lang: Lang; R: R; stats: SectorStat[] }) {
  const y = R.year;
  const title = `${tx(lang, "Özbekiston franşiza bozori")} ${y}`;
  const first = R.years[0][1], last = R.years[R.years.length - 1][1];
  const growth = Math.round((last / first - 1) * 100);
  const cagr = Math.round((Math.pow(last / first, 1 / (R.years.length - 1)) - 1) * 1000) / 10;
  const prev = R.years[R.years.length - 2][1];
  const yoy = Math.round((last / prev - 1) * 100);
  const maxY = Math.max(...R.years.map((x) => x[1]));
  const kp = (i: number) => R.kpis[i]?.[0] ?? "";
  const pct = (i: number) => parseInt(kp(i), 10) || 0;
  const local = pct(1), regions = pct(5), multi = pct(3);

  const [kRef, kOn] = useSeen<HTMLDivElement>();
  const [gRef, gOn] = useSeen<HTMLDivElement>();
  const [sRef, sOn] = useSeen<HTMLDivElement>();
  const [dRef, dOn] = useSeen<HTMLDivElement>();
  const [hover, setHover] = useState(R.years.length - 1);
  const [sec, setSec] = useState(0);
  const S = stats[sec];

  let acc = 0;
  const conic = R.branches.map(([, p], i) => { const a = acc; acc += p; return `${DONUT[i]} ${a}% ${acc}%`; }).join(",");

  const toc: [string, string][] = [
    ["raqamlar", tx(lang, "Asosiy raqamlar")], ["osish", tx(lang, "Bozor ösişi")], ["sohalar", tx(lang, "Sohalar")],
    ["tarmoq", tx(lang, "Tarmoq va hududlar")], ["xulosa", tx(lang, "Investorlar uçun xulosa")], ["metodika", tx(lang, "Metodika")],
  ];

  return (
    <>
      {/* hero */}
      <section className="cx rs-hero">
        <BgVideo src={media("market-city.mp4")} poster={media("market-city.jpg")} className="rs-vid" />
        <div className="w rs-hg">
          <div className="rs-hl">
            <div className="kick">{tx(lang, "FSA tadqiqoti")} · {y}</div>
            <h1>{title}</h1>
            <p className="rs-lead">{R.summary}</p>
            <div className="rs-meta">
              <span><b>{kp(0)}</b> {tx(lang, "brend")}</span>
              <span><b>{R.sectors.length}</b> {tx(lang, "soha")}</span>
              <span><b>{R.years[0][0]}–{y}</b> {tx(lang, "davr")}</span>
            </div>
            <div className="rs-btns">
              <ApplyButton className="pill pw" source={`Tadqiqot PDF ${y}`} title={`${title} — PDF`} gate="tadqiqot">{tx(lang, "PDF yuklab oliş")}<span aria-hidden="true">↓</span></ApplyButton>
              <a className="pill pg" href="#raqamlar">{tx(lang, "Raqamlarni körish")}</a>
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
          <div className="rs-head"><i>01</i><div><h2>{tx(lang, "Asosiy raqamlar")}</h2><p>{tx(lang, "Bozorning bugungi holati sakkiz körsatkiçda.")}</p></div></div>
          <div className="rs-kpis" ref={kRef}>
            {R.kpis.map(([v, l, h], i) => (
              <div key={l} className={`rs-k${h ? " hl" : ""}`} style={{ "--d": i } as React.CSSProperties}>
                <b><Count v={v} on={kOn} /></b><span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 growth */}
      <section className="rs-sec rs-dark" id="osish">
        <div className="w">
          <div className="rs-head"><i>02</i><div><h2>{tx(lang, "Bozor ösişi")}</h2><p>{tx(lang, "Faol franşiza brendlari soni, yillar böyiça.")}</p></div></div>
          <div className="rs-grow">
            <div className="rs-gstats">
              <div><b>+{growth}%</b><span>{R.years[0][0]}–{y} {tx(lang, "davrida ösiş")}</span></div>
              <div><b>{cagr}%</b><span>{tx(lang, "örtaça yillik ösiş")}</span></div>
              <div><b>+{yoy}%</b><span>{tx(lang, "ötgan yilga nisbatan")}</span></div>
            </div>
            <div className={`rs-chart${gOn ? " on" : ""}`} ref={gRef}>
              <div className="rs-tip" style={{ left: `clamp(56px, ${((hover + 0.5) / R.years.length) * 100}%, calc(100% - 56px))` }}>
                <b>{R.years[hover][1]}</b><span>{R.years[hover][0]} · {tx(lang, "brend")}</span>
              </div>
              <div className="rs-cols" onMouseLeave={() => setHover(R.years.length - 1)}>
                {R.years.map(([yy, v], i) => (
                  <button type="button" key={yy} className={i === hover ? "now" : ""} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} aria-label={`${yy}: ${v}`}>
                    <i style={{ height: `${(v / maxY) * 100}%`, "--d": i } as React.CSSProperties} />
                    <span>{yy}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 sectors */}
      <section className="rs-sec" id="sohalar">
        <div className="w">
          <div className="rs-head"><i>03</i><div><h2>{tx(lang, "Sohalar")}</h2><p>{tx(lang, "Sohani tanlang: bozordagi uluşi va reytingdagi brendlar körsatkiçlari.")}</p></div></div>
          <div className={`rs-sg${sOn ? " on" : ""}`} ref={sRef}>
            <div className="rs-slist" role="tablist" aria-label={tx(lang, "Sohalar")}>
              {stats.map((s, i) => (
                <button type="button" role="tab" aria-selected={i === sec} key={s.n} onClick={() => setSec(i)} style={{ "--d": i } as React.CSSProperties}>
                  <span className="n">{s.n}</span>
                  <span className="t"><i style={{ width: `${(s.share / stats[0].share) * 100}%` }} /></span>
                  <b>{s.share}%</b>
                </button>
              ))}
            </div>
            <div className="rs-sd" key={sec}>
              <div className="rs-sd-top"><span>{tx(lang, "Tanlangan soha")}</span><h3>{S.n}</h3></div>
              <div className="rs-sd-g">
                <div><b>{S.share}%</b><span>{tx(lang, "bozordagi uluşi")}</span></div>
                <div><b>≈{Math.round((S.share / 100) * (parseInt(kp(0), 10) || 0))}</b><span>{tx(lang, "faol brend")}</span></div>
                <div><b>{S.rated || "—"}</b><span>{tx(lang, "FSA reytingida")}</span></div>
                <div><b>{S.rated ? S.avg : "—"}</b><span>{tx(lang, "örtaça ball")}</span></div>
                <div><b>{S.rated ? `${S.pay} ${tx(lang, "oy")}` : "—"}</b><span>{tx(lang, "örtaça qoplaniş")}</span></div>
                <div><b>{S.rated ? `$${S.inv}k` : "—"}</b><span>{tx(lang, "boşlanğiç sarmoya")}</span></div>
              </div>
              {S.rated > 0
                ? <Link className="rs-sd-a" href={`/${lang}/rating?s=${encodeURIComponent(S.n)}`}>{tx(lang, "Reytingda körish")} →</Link>
                : <p className="rs-sd-x">{tx(lang, "Bu sohada hali baholangan brend yöq.")}</p>}
            </div>
          </div>
        </div>
      </section>

      <section className="um-s">
        <div className="w"><UzMap lang={lang} /></div>
      </section>

      {/* 04 network + regions */}
      <section className="rs-sec rs-soft" id="tarmoq">
        <div className="w">
          <div className="rs-head"><i>04</i><div><h2>{tx(lang, "Tarmoq va hududlar")}</h2><p>{tx(lang, "Brendlar qança katta va qayerda işlaydi.")}</p></div></div>
          <div className={`rs-net${dOn ? " on" : ""}`} ref={dRef}>
            <div className="rs-card rs-donut">
              <h3>{tx(lang, "Brendlar nuqtalar soni böyiça")}</h3>
              <div className="rs-dw">
                <div className="rs-d" style={{ background: `conic-gradient(${conic})` }}><span><b>{multi}%</b><small>{tx(lang, "2+ nuqta")}</small></span></div>
                <ul>{R.branches.map(([n, p], i) => <li key={n}><i style={{ background: DONUT[i] }} /><span>{n}</span><b>{p}%</b></li>)}</ul>
              </div>
            </div>
            <div className="rs-card rs-splits">
              <h3>{tx(lang, "Kelib çiqiş va hududlar")}</h3>
              <div className="rs-split">
                <div className="rs-sl"><span>{tx(lang, "Mahalliy brendlar")} <b>{local}%</b></span><span>{tx(lang, "Xorijiy")} <b>{100 - local}%</b></span></div>
                <div className="rs-sb"><i style={{ width: `${local}%` }} /></div>
              </div>
              <div className="rs-split">
                <div className="rs-sl"><span>{tx(lang, "Toşkent")} <b>{100 - regions}%</b></span><span>{tx(lang, "Viloyatlar")} <b>{regions}%</b></span></div>
                <div className="rs-sb"><i style={{ width: `${100 - regions}%` }} /></div>
              </div>
              <p className="rs-note">{tx(lang, "Mahalliy brendlar köpçilikni taşkil qiladi, lekin nuqtalarning aksariyati hali Toşkentda.")}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 05 takeaways */}
      <section className="rs-sec" id="xulosa">
        <div className="w">
          <div className="rs-head"><i>05</i><div><h2>{tx(lang, "Investorlar uçun xulosa")}</h2><p>{tx(lang, "Raqamlar amalda nimani anglatadi.")}</p></div></div>
          <div className="rs-take">
            <Link href={`/${lang}/rating?sort=pay`} className="rs-t">
              <em>{kp(6)}</em>
              <h3>{tx(lang, "Qoplaniş muddatini tekşiring")}</h3>
              <p>{tx(lang, "Örtaça qoplaniş 18 oy. Undan uzun vaʼda qilinsa, hisob-kitobni talab qiling.")}</p>
              <span>{tx(lang, "Tez qoplanadiganlar")} →</span>
            </Link>
            <Link href={`/${lang}/rating?g=A`} className="rs-t">
              <em>{kp(2)}</em>
              <h3>{tx(lang, "Hamma brend ham tayyor emas")}</h3>
              <p>{tx(lang, "412 brenddan faqat 137 tasi töliq franşiza paketiga ega. Sertifikatli brendlarni tanlang.")}</p>
              <span>{tx(lang, "A darajali brendlar")} →</span>
            </Link>
            <Link href={`/${lang}/check`} className="rs-t">
              <em>{regions}%</em>
              <h3>{tx(lang, "Viloyatlarda imkoniyat katta")}</h3>
              <p>{tx(lang, "Nuqtalarning faqat 31% i Toşkentdan taşqarida: hududiy franşiza uçun böş joy köp.")}</p>
              <span>{tx(lang, "Franşizani tekşiriş")} →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 06 methodology + cite */}
      <section className="rs-sec rs-soft" id="metodika">
        <div className="w">
          <div className="rs-head"><i>06</i><div><h2>{tx(lang, "Metodika")}</h2><p>{tx(lang, "Raqamlar qayerdan olingan.")}</p></div></div>
          <div className="rs-meth">
            <div className="rs-card"><b>01</b><h3>{tx(lang, "Manbalar")}</h3><p>{tx(lang, "Françayzerlar sörovnomasi, oçiq reyestrlar va FSA audit maʼlumotlari.")}</p></div>
            <div className="rs-card"><b>02</b><h3>{tx(lang, "Qamrov")}</h3><p>{tx(lang, "Özbekistonda faol işlayotgan 412 ta franşiza brendi.")}</p></div>
            <div className="rs-card"><b>03</b><h3>{tx(lang, "Davr")}</h3><p>{tx(lang, "2021–2026 yillar, maʼlumotlar har yili yangilanadi.")}</p></div>
            <div className="rs-card"><b>04</b><h3>{tx(lang, "Eslatma")}</h3><p>{tx(lang, "Saytdagi raqamlar namuna: yakuniy qiymatlar tadqiqot PDFʼidan kiritiladi.")}</p></div>
          </div>
          <div className="rs-cite" id="cite">
            <div className="rs-card">
              <h3>{tx(lang, "OAV va bloggerlar uçun")}</h3>
              <p>{tx(lang, "Raqamlardan foydalanganda manbani körsating.")}</p>
              <CopyBox lang={lang} text={`${tx(lang, "Manba: FSA, Özbekiston franşiza bozori tadqiqoti,")} ${y}`} />
              <div className="rs-share"><Share title={`${title} — FSA`} path={`/${lang}/research/${y}`} /></div>
            </div>
            <div className="rs-card rs-pdf">
              <span className="rs-pdf-k">PDF · {y}</span>
              <h3>{tx(lang, "Töliq hisobotni yuklab oling")}</h3>
              <p>{tx(lang, "Barça grafiklar, sohalar kesimi va metodika bir faylda.")}</p>
              <ApplyButton className="btn b1 arrow" source={`Tadqiqot PDF ${y}`} title={`${title} — PDF`} gate="tadqiqot">{tx(lang, "PDF yuklab oliş")}</ApplyButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
