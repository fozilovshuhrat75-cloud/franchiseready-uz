"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { tx, unit } from "@/lib/tx";
import { ApplyButton } from "./Apply";
import "@/app/fix7.css";

/* ---------- shared: reveal once in view ---------- */
function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

const money = (k: number) => {
  const a = Math.abs(k);
  const s = a >= 100 ? Math.round(a).toString() : a.toFixed(1).replace(/\.0$/, "");
  return `${k < 0 ? "−" : ""}$${s}`;
};

type FieldP = { id: string; k: string; label: string; v: number; set: (n: number) => void; min: number; max: number; step: number; fmt: (n: number) => string };
function Field({ id, k, label, v, set, min, max, step, fmt }: FieldP) {
  return (
    <label className="rf" htmlFor={`${id}-${k}`}>
      <span className="rf-h"><span>{label}</span><b>{fmt(v)}</b></span>
      <input id={`${id}-${k}`} type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} style={{ "--v": `${((v - min) / (max - min)) * 100}%` } as React.CSSProperties} />
    </label>
  );
}

/* ---------- Investor calculator ---------- */
export type RoiPreset = { name?: string; inv: number; payClaim?: number; royPct?: number; royFixed?: number };

export function Roi({ lang, preset }: { lang: Lang; preset?: RoiPreset }) {
  const id = useId();
  const p = preset ?? { inv: 50, payClaim: undefined, royPct: 0.05 };
  // Start from the franchisor's own claim: revenue that would give the claimed payback at a 22% margin.
  const m0 = 0.22;
  const roy0 = p.royFixed ? 0 : p.royPct ?? 0.05;
  const rev0 = p.payClaim ? Math.round(((p.inv / p.payClaim + (p.royFixed ?? 0)) / (m0 - roy0)) * 2) / 2 : 15;
  const [inv, setInv] = useState(p.inv);
  const [rev, setRev] = useState(Math.min(120, Math.max(2, rev0)));
  const [mar, setMar] = useState(22);
  const [roy, setRoy] = useState(Math.round(roy0 * 100));
  const [ref, seen] = useSeen<HTMLDivElement>();

  const fixed = p.royFixed ?? 0;
  const profit = rev * (mar / 100) - rev * (roy / 100) - fixed; // $k per month
  const pay = profit > 0 ? inv / profit : Infinity;
  const net36 = profit * 36 - inv;
  const roi36 = (net36 / inv) * 100;
  const tone = pay <= 24 ? "ok" : pay <= 36 ? "mid" : "bad";

  // Cumulative cash over 36 months
  const W = 600, H = 220, P = 18;
  const lo = Math.min(-inv, net36), hi = Math.max(0, net36);
  const span = hi - lo || 1;
  const X = (m: number) => P + (m / 36) * (W - 2 * P);
  const Y = (v: number) => P + ((hi - v) / span) * (H - 2 * P);
  const pts = Array.from({ length: 37 }, (_, m) => [X(m), Y(-inv + profit * m)] as const);
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const area = `${line} L${X(36).toFixed(1)} ${Y(0).toFixed(1)} L${X(0).toFixed(1)} ${Y(0).toFixed(1)} Z`;
  const be = pay <= 36 ? { x: X(pay), y: Y(0) } : null;

  const verdict = {
    ok: tx(lang, "Yaxşi: 2 yil içida qoplanadi."),
    mid: tx(lang, "Örtaça: qoplaniş 2–3 yil. Raqamlarni filiallar bilan tekşiring."),
    bad: tx(lang, "Xavfli: 3 yilda qoplanmaydi. Narx, marja yoki royaltini qayta körib çiqing."),
  }[tone];
  const gap = p.payClaim && isFinite(pay) ? Math.round(pay - p.payClaim) : null;

  return (
    <div ref={ref} className={`roi${seen ? " in" : ""}`}>
      <div className="roi-in">
        <Field id={id} k="inv" label={tx(lang, "Investitsiya")} v={inv} set={setInv} min={5} max={200} step={1} fmt={(n) => money(n) + unit(lang, "k")} />
        <Field id={id} k="rev" label={tx(lang, "Oylik tuşum")} v={rev} set={setRev} min={2} max={120} step={0.5} fmt={(n) => money(n) + unit(lang, "k")} />
        <Field id={id} k="mar" label={tx(lang, "Sof marja (royaltigaça)")} v={mar} set={setMar} min={5} max={45} step={1} fmt={(n) => `${n}%`} />
        <Field id={id} k="roy" label={fixed ? `${tx(lang, "Royalti")} (+${money(fixed)}${unit(lang, "k")} / ${unit(lang, "mo")})` : tx(lang, "Royalti")} v={roy} set={setRoy} min={0} max={12} step={0.5} fmt={(n) => `${n}%`} />
        <p className="roi-note">{tx(lang, "Boşlanğiç qiymatlar françayzer vaʼdasidan olingan. Öz raqamlaringizni kiriting.")}</p>
      </div>
      <div className="roi-out">
        <div className="roi-kpis">
          <div><span>{tx(lang, "Oylik sof foyda")}</span><b className={profit <= 0 ? "neg" : undefined}>{money(profit)}{unit(lang, "k")}</b></div>
          <div><span>{tx(lang, "Qoplaniş")}</span><b>{isFinite(pay) ? `${Math.ceil(pay)} ${unit(lang, "mo")}` : "∞"}</b></div>
          <div><span>{tx(lang, "3 yildan keyin")}</span><b className={net36 < 0 ? "neg" : "pos"}>{money(net36)}{unit(lang, "k")}</b><small>ROI {isFinite(roi36) ? `${Math.round(roi36)}%` : "—"}</small></div>
        </div>
        <figure className="roi-ch" aria-label={tx(lang, "36 oylik pul oqimi")}>
          <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <clipPath id={`${id}-up`}><rect x="0" y="0" width={W} height={Math.max(0, Y(0))} /></clipPath>
              <clipPath id={`${id}-dn`}><rect x="0" y={Y(0)} width={W} height={Math.max(0, H - Y(0))} /></clipPath>
            </defs>
            {[0, 12, 24, 36].map((m) => <line key={m} className="roi-gv" x1={X(m)} x2={X(m)} y1={P} y2={H - P} />)}
            <line className="roi-zero" x1={P} x2={W - P} y1={Y(0)} y2={Y(0)} />
            <path className="roi-area up" d={area} clipPath={`url(#${id}-up)`} />
            <path className="roi-area dn" d={area} clipPath={`url(#${id}-dn)`} />
            <path className="roi-line" d={line} pathLength={1} />
            {be && <g className="roi-be" style={{ transform: `translate(${be.x}px, ${be.y}px)` }}><circle r="7" /><circle r="14" className="pulse" /></g>}
          </svg>
          <div className="roi-x"><span>0</span><span>12 {unit(lang, "mo")}</span><span>24 {unit(lang, "mo")}</span><span>36 {unit(lang, "mo")}</span></div>
        </figure>
        <div className={`roi-v ${tone}`}>
          <i aria-hidden="true" />
          <div>
            <b>{verdict}</b>
            {gap !== null && Math.abs(gap) >= 2 && (
              <span>{gap > 0 ? tx(lang, "Sizning hisobingiz françayzer vaʼdasidan uzoqroq:") : tx(lang, "Sizning hisobingiz françayzer vaʼdasidan qisqaroq:")} {Math.abs(gap)} {unit(lang, "mo")} ({tx(lang, "vaʼda")}: {p.payClaim} {unit(lang, "mo")})</span>
            )}
          </div>
        </div>
        <ApplyButton className="btn b1" source={`Kalkulyator${p.name ? `: ${p.name}` : ""}`} title={tx(lang, "Raqamlarni ekspert bilan tekşiriş")}>{tx(lang, "Raqamlarni ekspert bilan tekşiriş")}</ApplyButton>
      </div>
    </div>
  );
}

/* ---------- Radar: brand vs sector average on 10 criteria ---------- */
export function Radar({ lang, labels, brand, avg, name, sector }: { lang: Lang; labels: string[]; brand: number[]; avg: number[]; name: string; sector: string }) {
  const [ref, seen] = useSeen<HTMLDivElement>();
  const [hot, setHot] = useState<number | null>(null);
  const n = labels.length, C = 160, R = 120;
  const pt = (i: number, r: number) => {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    return [C + Math.cos(a) * r, C + Math.sin(a) * r] as const;
  };
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, R * Math.max(0.04, Math.min(1, v))).map((x) => x.toFixed(1)).join(",")).join(" ");
  const better = useMemo(() => brand.filter((v, i) => v >= avg[i] + 0.04).length, [brand, avg]);
  return (
    <div ref={ref} className={`rad${seen ? " in" : ""}`}>
      <div className="rad-fig">
        <svg viewBox="0 0 320 320" role="img" aria-label={`${name}: ${tx(lang, "10 mezon böyiça profil")}`}>
          {[0.25, 0.5, 0.75, 1].map((k) => <polygon key={k} className="rad-ring" points={labels.map((_, i) => pt(i, R * k).join(",")).join(" ")} />)}
          {labels.map((_, i) => { const [x, y] = pt(i, R); return <line key={i} className={`rad-ax${hot === i ? " on" : ""}`} x1={C} y1={C} x2={x} y2={y} />; })}
          <polygon className="rad-avg" points={poly(avg)} />
          <polygon className="rad-br" points={poly(brand)} />
          {brand.map((v, i) => { const [x, y] = pt(i, R * Math.max(0.04, Math.min(1, v))); return <circle key={i} className={`rad-pt${hot === i ? " on" : ""}`} cx={x} cy={y} r={hot === i ? 6 : 4} style={{ "--d": `${i * 40}ms` } as React.CSSProperties} />; })}
          {labels.map((_, i) => { const [x, y] = pt(i, R + 20); return <text key={i} className={`rad-n${hot === i ? " on" : ""}`} x={x} y={y} textAnchor="middle" dominantBaseline="central">{i + 1}</text>; })}
        </svg>
        <div className="rad-leg"><span className="b">{name}</span><span className="a">{tx(lang, "Soha örtaçasi")}: {sector}</span></div>
      </div>
      <div className="rad-side">
        <p className="rad-sum"><b>{better}/10</b> {tx(lang, "mezonda brend soha örtaçasidan yuqori.")}</p>
        <ol className="rad-list">
          {labels.map((l, i) => {
            const d = Math.round((brand[i] - avg[i]) * 100);
            return (
              <li key={i} className={hot === i ? "on" : undefined} onMouseEnter={() => setHot(i)} onMouseLeave={() => setHot(null)} onFocus={() => setHot(i)} onBlur={() => setHot(null)} tabIndex={0}>
                <em>{i + 1}</em><span>{l}</span>
                <b className={d > 3 ? "up" : d < -3 ? "dn" : undefined}>{d > 0 ? "+" : ""}{d}%</b>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
