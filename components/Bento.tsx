"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";
import { dl } from "@/lib/data";
import { type Lang } from "@/lib/i18n";
import { tx, unit } from "@/lib/tx";
import "@/app/fix10.css";

/* Framer-style "whole platform" bento: every tile is a small working piece of the product. */

function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.18 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

/* Mouse-following light on each tile */
const spot = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
};

function Tile({ cls, kick, title, href, cta, children, i }: { cls: string; kick: string; title: string; href?: string; cta?: string; children: ReactNode; i: number }) {
  return (
    <article className={`bt ${cls}`} onPointerMove={spot} style={{ ["--i" as string]: i }}>
      <div className="bt-h">
        <span className="bt-k">{kick}</span>
        <h3>{title}</h3>
      </div>
      <div className="bt-ui">{children}</div>
      {href && cta && <Link className="bt-a" href={href}>{cta} <span aria-hidden="true">→</span></Link>}
    </article>
  );
}

function MiniRadar({ v, avg }: { v: number[]; avg: number[] }) {
  const n = v.length, c = 80, R = 62;
  const pt = (k: number, s: number) => {
    const a = (Math.PI * 2 * k) / n - Math.PI / 2;
    return `${(c + Math.cos(a) * R * s).toFixed(1)},${(c + Math.sin(a) * R * s).toFixed(1)}`;
  };
  return (
    <svg viewBox="0 0 160 160" className="bt-rad" aria-hidden="true">
      {[0.33, 0.66, 1].map((s) => <polygon key={s} points={v.map((_, k) => pt(k, s)).join(" ")} className="gridl" />)}
      {v.map((_, k) => <line key={k} x1={c} y1={c} x2={pt(k, 1).split(",")[0]} y2={pt(k, 1).split(",")[1]} className="gridl" />)}
      <polygon points={avg.map((s, k) => pt(k, s)).join(" ")} className="avg" />
      <polygon points={v.map((s, k) => pt(k, s)).join(" ")} className="brand" />
      {v.map((s, k) => { const [x, y] = pt(k, s).split(","); return <circle key={k} cx={x} cy={y} r="2.6" className="dot" />; })}
    </svg>
  );
}

export function Bento({ lang }: { lang: Lang }) {
  const D = dl(lang);
  const top = D.FRANCHISES.slice().sort((a, b) => b.sc - a.sc).slice(0, 7);
  const lead = top[0];
  const W = D.CRIT.map((c) => c.w);
  const norm = (cs: number[]) => cs.map((x, i) => x / W[i]);
  const avg = W.map((_, i) => D.FRANCHISES.reduce((a, f) => a + f.cs[i] / W[i], 0) / D.FRANCHISES.length);
  const [ref, seen] = useSeen<HTMLDivElement>();

  // live payback demo
  const [inv, setInv] = useState(40);
  const rev = 14, mar = 0.24, roy = 0.05;
  const profit = rev * mar - rev * roy;
  const pay = Math.round(inv / profit);
  const verdict = pay <= 24 ? "ok" : pay <= 36 ? "mid" : "bad";

  const [a, b] = [top[0], top[3] || top[1]];
  const cmp: [string, number, number, boolean][] = [
    [tx(lang, "Ball"), a.sc, b.sc, true],
    [tx(lang, "Qoplaniş"), a.pay, b.pay, false],
    [tx(lang, "Nuqtalar"), a.loc, b.loc, true],
  ];

  return (
    <section className="bento-s" aria-labelledby="bento-h">
      <div className="w">
        <div className="bento-head">
          <span className="bt-pill"><i />{tx(lang, "Bitta platforma")}</span>
          <h2 id="bento-h">{tx(lang, "Taxmin emas — tekşirilgan tizim.")}</h2>
          <p>{tx(lang, "Reyting, brend profili, kalkulyator, soliştiriş va sertifikat — franşiza haqida qaror qabul qiliş uçun kerak bölgan hamma narsa bir joyda.")}</p>
        </div>

        <div ref={ref} className={`bento${seen ? " on" : ""}`}>
          <Tile cls="b-rank" i={0} kick={tx(lang, "Reyting")} title={tx(lang, "Eng yuqori ball olgan franşizalar")} href={`/${lang}/rating`} cta={tx(lang, "Töliq reyting")}>
            <ol className="bt-lb">
              {top.map((f, k) => (
                <li key={f.id} style={{ ["--d" as string]: k }}>
                  <Link href={`/${lang}/rating/${f.id}`}>
                    <span className="n">{k + 1}</span>
                    <span className="bl">{f.ini}</span>
                    <span className="nm"><b>{f.n}</b><small>{f.s}</small></span>
                    <span className="lbar"><i style={{ width: `${f.sc}%` }} /></span>
                    <span className={`sc g${f.gk}`}>{f.sc}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </Tile>

          <Tile cls="b-rad" i={1} kick={tx(lang, "Brend profili")} title={tx(lang, "10 mezon, bir qarashda")} href={`/${lang}/rating/${lead.id}`} cta={lead.n}>
            <MiniRadar v={norm(lead.cs)} avg={avg} />
            <div className="bt-leg"><span><i className="o" />{lead.n}</span><span><i />{tx(lang, "Soha örtaçasi")}</span></div>
          </Tile>

          <Tile cls="b-roi" i={2} kick={tx(lang, "Kalkulyator")} title={tx(lang, "Pulingiz qança vaqtda qaytadi?")} href={`/${lang}/check`} cta={tx(lang, "Töliq hisob-kitob")}>
            <div className="bt-roi">
              <div className="row"><span>{tx(lang, "Investitsiya")}</span><b>${inv}{unit(lang, "k")}</b></div>
              <input type="range" min={10} max={120} step={5} value={inv} onChange={(e) => setInv(+e.target.value)} aria-label={tx(lang, "Investitsiya")} style={{ ["--p" as string]: `${((inv - 10) / 110) * 100}%` }} />
              <div className={`out ${verdict}`}>
                <b>{pay}</b><span>{unit(lang, "mo")}</span>
                <em>{verdict === "ok" ? tx(lang, "Yaxşi muddat") : verdict === "mid" ? tx(lang, "Örtaça") : tx(lang, "Uzoq muddat")}</em>
              </div>
            </div>
          </Tile>

          <Tile cls="b-cert" i={3} kick={tx(lang, "Sertifikat")} title={tx(lang, "Bir bosişda tekşiriladi")} href={`/${lang}/rating/${lead.id}`} cta={tx(lang, "Sertifikatni tekşiriş")}>
            <div className="bt-cert">
              <div className="cc">
                <span className="cc-g">{lead.g}</span>
                <span className="cc-t">FSA · {tx(lang, "Sertifikat")}</span>
                <b>{lead.n}</b>
                <span className="cc-no">{lead.no}</span>
                <span className="cc-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>{tx(lang, "Haqiqiy")} · {lead.v}</span>
                <i className="shine" />
              </div>
            </div>
          </Tile>

          <Tile cls="b-cmp" i={4} kick={tx(lang, "Soliştiriş")} title={tx(lang, "Yonma-yon, raqamlar bilan")} href={`/${lang}/compare`} cta={tx(lang, "Soliştiriş")}>
            <div className="bt-cmp">
              <div className="hd"><b>{a.n}</b><span>vs</span><b>{b.n}</b></div>
              {cmp.map(([l, x, y, hi]) => {
                const m = Math.max(x, y);
                const win = hi ? x >= y : x <= y;
                return (
                  <div key={l} className="r">
                    <span className={`cv${win ? " win" : ""}`}>{x}</span>
                    <span className="bars"><i className="l" style={{ width: `${(x / m) * 50}%` }} /><i className="rr" style={{ width: `${(y / m) * 50}%` }} /></span>
                    <span className={`cv${!win ? " win" : ""}`}>{y}</span>
                    <small>{l}</small>
                  </div>
                );
              })}
            </div>
          </Tile>

          <Tile cls="b-stat" i={5} kick={tx(lang, "Metodika")} title={tx(lang, "Oçiq va bir xil qoida")} href={`/${lang}/standards`} cta={tx(lang, "Standartni öqiş")}>
            <div className="bt-st">
              <div><b>10</b><span>{tx(lang, "mezon")}</span></div>
              <div><b>100</b><span>{tx(lang, "ball")}</span></div>
              <div><b>3</b><span>{tx(lang, "bosqiç audit")}</span></div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

/* Endless logo row, like the "trusted by" strip on product sites */
export function Marquee({ items, label }: { items: string[]; label: string }) {
  const row = [...items, ...items];
  return (
    <section className="mq-s" aria-label={label}>
      <div className="w"><p className="mq-l">{label}</p></div>
      <div className="mq" aria-hidden="true">
        <div className="mq-t">{row.map((n, i) => <span key={i}>{n}</span>)}</div>
      </div>
      <ul className="sr">{items.map((n) => <li key={n}>{n}</li>)}</ul>
    </section>
  );
}
