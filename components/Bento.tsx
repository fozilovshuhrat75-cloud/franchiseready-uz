"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode, type PointerEvent } from "react";
import { certified, dl, som } from "@/lib/data";
import { type Lang } from "@/lib/i18n";
import { LevelScale } from "@/components/ui";
import { tx, unit } from "@/lib/tx";
import "@/app/fix10.css";
import { useSeen } from "@/lib/seen";

/* Framer-style "whole platform" bento: every tile is a small working piece of the product. */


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

function MiniRadar({ v, avg }: { v: number[]; avg?: number[] }) {
  const n = v.length, c = 80, R = 62;
  const pt = (k: number, s: number) => {
    const a = (Math.PI * 2 * k) / n - Math.PI / 2;
    return `${(c + Math.cos(a) * R * s).toFixed(1)},${(c + Math.sin(a) * R * s).toFixed(1)}`;
  };
  return (
    <svg viewBox="0 0 160 160" className="bt-rad" aria-hidden="true">
      {[0.33, 0.66, 1].map((s) => <polygon key={s} points={v.map((_, k) => pt(k, s)).join(" ")} className="gridl" />)}
      {v.map((_, k) => <line key={k} x1={c} y1={c} x2={pt(k, 1).split(",")[0]} y2={pt(k, 1).split(",")[1]} className="gridl" />)}
      {avg && <polygon points={avg.map((s, k) => pt(k, s)).join(" ")} className="avg" />}
      <polygon points={v.map((s, k) => pt(k, s)).join(" ")} className="brand" />
      {v.map((s, k) => { const [x, y] = pt(k, s).split(","); return <circle key={k} cx={x} cy={y} r="2.6" className="dot" />; })}
    </svg>
  );
}

export function Bento({ lang }: { lang: Lang }) {
  const D = dl(lang);
  const W = D.CRIT.map((c) => c.w);
  const wmax = Math.max(...W);
  const LV = D.LEVELS;
  const TOP = [100, 84, 69, 49];
  const [ref, seen] = useSeen<HTMLDivElement>();

  // live payback demo
  const [inv, setInv] = useState(500); // mln soʻm
  const rev = 170, mar = 0.24, roy = 0.05;
  const profit = rev * mar - rev * roy;
  const pay = Math.round(inv / profit);
  const verdict = pay <= 24 ? "ok" : pay <= 36 ? "mid" : "bad";

  return (
    <section className="bento-s" aria-labelledby="bento-h">
      <div className="w">
        <div className="bento-head">
          <span className="bt-pill"><i />{tx(lang, "Bitta platforma")}</span>
          <h2 id="bento-h">{tx(lang, "Taxmin emas — tekshirilgan tizim.")}</h2>
          <p>{tx(lang, "Reyting, brend profili, kalkulyator va sertifikat — franshizani oʻrganish uchun kerak boʻlgan hamma narsa bir joyda.")}</p>
        </div>

        <div ref={ref} className={`bento${seen ? " on" : ""}`}>
          <Tile cls="b-rank" i={0} kick={tx(lang, "Reyting")} title={tx(lang, "Daraja ballga qarab beriladi")} href={`/${lang}/rating`} cta={tx(lang, "Reyting haqida")}>
            <ol className="bt-lb bt-lv">
              {LV.map((l, k) => (
                <li key={l.g} className={`g${"ABCX"[k]}`} style={{ ["--d" as string]: k }}>
                  <Link href={`/${lang}/standards`}>
                    <span className="bl">{certified(l) ? l.g.replace("MOS-", "") : "✕"}</span>
                    <span className="nm"><b>{certified(l) ? `${l.g} · ${l.n}` : `${l.n} · ${l.g}`}</b>{" "}<small>{l.r}</small></span>
                    <span className="lbar"><i style={{ width: `${TOP[k]}%` }} /></span>{" "}
                    <span className={`sc g${"ABCX"[k]}`}>{certified(l) ? `${l.r.split("–")[0]}+` : "<50"}</span>
                  </Link>
                </li>
              ))}
            </ol>
            <LevelScale lang={lang} />
          </Tile>

          <Tile cls="b-rad" i={1} kick={tx(lang, "Standart")} title={tx(lang, "10 mezon, bir qarashda")} href={`/${lang}/standards`} cta={tx(lang, "10 mezonni koʻrish")}>
            <MiniRadar v={W.map((w) => w / wmax)} />
            <div className="bt-leg"><span><i className="o" />{tx(lang, "Har bir mezonning ulushi")}</span></div>
          </Tile>

          <Tile cls="b-roi" i={2} kick={tx(lang, "Kalkulyator")} title={tx(lang, "Pulingiz qancha vaqtda qaytadi?")} href={`/${lang}/check`} cta={tx(lang, "Toʻliq hisob-kitob")}>
            <div className="bt-roi">
              <div className="row"><span>{tx(lang, "Investitsiya")}</span>{" "}<b>{som(inv, lang)}</b></div>
              <input type="range" min={100} max={1500} step={50} value={inv} onChange={(e) => setInv(+e.target.value)} aria-label={tx(lang, "Investitsiya")} style={{ ["--p" as string]: `${((inv - 100) / 1400) * 100}%` }} />
              <div className={`out ${verdict}`}>
                <b>{pay}</b>{" "}<span>{unit(lang, "mo")}</span>
                <em>{verdict === "ok" ? tx(lang, "2 yilgacha") : verdict === "mid" ? tx(lang, "2–3 yil") : tx(lang, "3 yildan koʻp")}</em>
              </div>
            </div>
          </Tile>

          <Tile cls="b-cert" i={3} kick={tx(lang, "Sertifikat")} title={tx(lang, "Bir bosishda tekshiriladi")} href={`/${lang}/verify`} cta={tx(lang, "Reyestrni ochish")}>
            <div className="bt-cert">
              <div className="cc">
                <span className="cc-g">MOS-F3</span>
                <span className="cc-t">FSA · {tx(lang, "Sertifikat")}</span>
                <b>{tx(lang, "Sizning brendingiz")}</b>
                <span className="cc-no">FSA · {tx(lang, "reyestr raqami")}</span>
                <span className="cc-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>{tx(lang, "Reyestrda tekshiriladi")}</span>
                <i className="shine" />
              </div>
            </div>
          </Tile>

          <Tile cls="b-stat" i={5} kick={tx(lang, "Metodika")} title={tx(lang, "Ochiq va bir xil qoida")} href={`/${lang}/standards`} cta={tx(lang, "Standartni oʻqish")}>
            <div className="bt-st">
              <div><b>10</b>{" "}<span>{tx(lang, "mezon")}</span></div>
              <div><b>100</b>{" "}<span>{tx(lang, "ball")}</span></div>
              <div><b>3</b>{" "}<span>{tx(lang, "sertifikat darajasi")}</span></div>
            </div>
          </Tile>
        </div>
      </div>
    </section>
  );
}

/* Endless logo row, like the "trusted by" strip on product sites */
/* Illustrative logo marks for the brands in the sample rating (not real company logos) */
const MARK: Record<string, React.ReactNode> = {
  cup: <><path d="M5 10h14v4a6 6 0 0 1-6 6h-2a6 6 0 0 1-6-6z" /><path d="M19 11h1.5a2.5 2.5 0 0 1 0 5H18" /><path d="M9 3c-1 1.5 1 2.5 0 4M13 3c-1 1.5 1 2.5 0 4" /></>,
  flower: <><circle cx="12" cy="7" r="3" /><circle cx="17" cy="12" r="3" /><circle cx="12" cy="17" r="3" /><circle cx="7" cy="12" r="3" /><circle cx="12" cy="12" r="1.4" /></>,
  flask: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" /><path d="M7.5 15h9" /></>,
  bolt: <><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></>,
  house: <><path d="M4 11 12 4l8 7" /><path d="M6 10v10h12V10" /><path d="M10 20v-5h4v5" /></>,
  bubble: <><path d="M4 5h16v11H9l-5 4z" /><path d="M8 9h8M8 12h5" /></>,
  drop: <><path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" /><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" /></>,
  wrap: <><circle cx="12" cy="12" r="8" /><path d="M12 4a8 8 0 0 0 0 16M8 8c3 1 5 4 5 8" /></>,
  wheat: <><path d="M12 21V8" /><path d="M12 8c-2-1-3-3-3-5 2 1 3 3 3 5zM12 8c2-1 3-3 3-5-2 1-3 3-3 5zM12 13c-2-1-3.5-3-3.5-5 2 1 3.5 3 3.5 5zM12 13c2-1 3.5-3 3.5-5-2 1-3.5 3-3.5 5zM12 18c-2-1-3.5-3-3.5-5 2 1 3.5 3 3.5 5zM12 18c2-1 3.5-3 3.5-5-2 1-3.5 3-3.5 5z" /></>,
  robot: <><rect x="5" y="8" width="14" height="11" rx="3" /><path d="M12 4v4M9 13h.01M15 13h.01M9.5 16.5h5" /><circle cx="12" cy="3.5" r="1" /></>,
};
export type MqItem = { n: string; k?: string; st?: string; img?: string; w?: number; h?: number };
export function Marquee({ items, label }: { items: MqItem[]; label: string }) {
  const row = [...items, ...items];
  return (
    <section className="mq-s" aria-label={label}>
      <div className="w"><p className="mq-l">{label}</p></div>
      <div className="mq" aria-hidden="true">
        <div className="mq-t">{row.map((it, i) => (
          <span key={i} className={`mq-lg ${it.st || ""}${it.img ? " mq-im" : ""}`}>
            {it.img ? <img src={it.img} alt="" width={it.w} height={it.h} loading="lazy" /> : null}
            {it.k && <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{MARK[it.k]}</svg>}
            {!it.img && <em>{it.n}</em>}
          </span>
        ))}</div>
      </div>
      <ul className="sr">{items.map((it) => <li key={it.n}>{it.n}</li>)}</ul>
    </section>
  );
}
