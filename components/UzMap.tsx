"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { UZ_CITIES, UZ_COUNTRY, UZ_H, UZ_REGIONS, UZ_W } from "@/lib/uzmap";
import "../app/fix18.css";

/* sample outlet counts per city (sum = 3 200); final values come from the research */
const NET: [string, number, number][] = [
  ["Toshkent", 2210, 214], ["Samarqand", 230, 41], ["Fargʻona", 160, 33], ["Andijon", 140, 28], ["Namangan", 120, 26], ["Buxoro", 110, 24],
  ["Qarshi", 60, 15], ["Navoiy", 50, 13], ["Jizzax", 40, 11], ["Termiz", 35, 9], ["Urganch", 30, 9], ["Nukus", 15, 6],
];
const HUB = "Toshkent";
const total = NET.reduce((a, [, n]) => a + n, 0);

export function UzMap({ lang, compact }: { lang: Lang; compact?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  const [sel, setSel] = useState(1);
  const [ready, setReady] = useState(false);
  useEffect(() => { if (!on) return; const t = setTimeout(() => setReady(true), 2700); return () => clearTimeout(t); }, [on]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [hx, hy] = UZ_CITIES[HUB];
  const arc = (n: string) => {
    const [x, y] = UZ_CITIES[n];
    const mx = (hx + x) / 2, my = (hy + y) / 2 - Math.hypot(x - hx, y - hy) * 0.28;
    return `M${hx} ${hy}Q${mx} ${my} ${x} ${y}`;
  };
  const [cn, co, cb] = NET[sel];
  const [cx, cy] = UZ_CITIES[cn];
  const r = (n: number) => 4 + Math.sqrt(n) * 0.32;

  return (
    <div className={`um${on ? " on" : ""}${compact ? " um-c" : ""}`} ref={ref}>
      <div className="um-l">
        <div className="kick">{tx(lang, "Franshiza xaritasi")}</div>
        <h2>{tx(lang, "Oʻzbekiston boʻylab")} <em className="nw">{total.toLocaleString("ru-RU").replace(/ /g, " ")}+</em> {tx(lang, "franshiza nuqtasi")}</h2>
        <p className="um-p">{tx(lang, "Tarmoq Toshkentdan boshlanib, viloyatlarga tarqalmoqda. Shaharni tanlang: nuqtalar va brendlar soni.")}</p>
        <ul className="um-list" role="listbox" aria-label={tx(lang, "Shaharlar")}>
          {NET.slice(0, compact ? 6 : 8).map(([n, o], i) => (
            <li key={n}>
              <button type="button" role="option" aria-selected={i === sel} onClick={() => setSel(i)} onMouseEnter={() => setSel(i)}>
                <span className="n">{tx(lang, n)}</span>
                <span className="t"><i style={{ width: `${Math.max(4, (o / NET[0][1]) * 100)}%`, "--d": i } as React.CSSProperties} /></span>
                <b>{o.toLocaleString("ru-RU").replace(/ /g, " ")}</b>
              </button>
            </li>
          ))}
        </ul>
        <Link className="um-a" href={`/${lang}/research#tarmoq`}>{tx(lang, "Hududlar tahlili")} →</Link>
      </div>

      <div className="um-r">
        <svg viewBox={`-20 -20 ${UZ_W + 40} ${UZ_H + 40}`} role="img" aria-label={tx(lang, "Oʻzbekiston franshiza xaritasi")}>
          <defs>
            <linearGradient id="umG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffb36b" /><stop offset=".55" stopColor="#ff7a2e" /><stop offset="1" stopColor="#ff5200" /></linearGradient>
            <radialGradient id="umH"><stop offset="0" stopColor="#ff5200" stopOpacity=".55" /><stop offset="1" stopColor="#ff5200" stopOpacity="0" /></radialGradient>
          </defs>
          <path className="um-fill" d={UZ_COUNTRY} />
          {UZ_REGIONS.map((d, i) => <path key={i} className="um-reg" d={d} pathLength={1} style={{ "--d": i } as React.CSSProperties} />)}
          <path className="um-out" d={UZ_COUNTRY} pathLength={1} stroke="url(#umG)" />
          <circle className="um-halo" cx={hx} cy={hy} r={90} fill="url(#umH)" />
          {NET.slice(1).map(([n], i) => (
            <g key={n}>
              <path id={`ua-${i}`} className={`um-arc${NET[sel][0] === n ? " sel" : ""}`} d={arc(n)} pathLength={1} style={{ "--d": i } as React.CSSProperties} />
              {on && (
                <circle className="um-pk" r="3.2" opacity="0">
                  <set attributeName="opacity" to="1" begin={`${2.4 + i * 0.35}s`} />
                  <animateMotion dur={`${5 + (i % 4)}s`} begin={`${2.4 + i * 0.35}s`} repeatCount="indefinite" keyPoints="0;1" keyTimes="0;1" calcMode="linear"><mpath href={`#ua-${i}`} /></animateMotion>
                </circle>
              )}
            </g>
          ))}
          {NET.map(([n, o], i) => {
            const [x, y] = UZ_CITIES[n];
            return (
              <g key={n} className={`um-c${i === sel ? " sel" : ""}${n === HUB ? " hub" : ""}`} style={{ "--d": i } as React.CSSProperties} onMouseEnter={() => setSel(i)} onClick={() => setSel(i)}>
                <circle className="um-ring" cx={x} cy={y} r={r(o) + 7} />
                <circle className="um-dot" cx={x} cy={y} r={r(o)} />
              </g>
            );
          })}
          {ready && <g className="um-tip" transform={`translate(${Math.min(Math.max(cx, 110), UZ_W - 110)} ${cy - r(co) - 18})`} key={sel}>
            <rect x="-104" y="-62" width="208" height="56" rx="14" />
            <text x="0" y="-38" textAnchor="middle" className="t1">{tx(lang, cn)}</text>
            <text x="0" y="-17" textAnchor="middle" className="t2">{co.toLocaleString("ru-RU").replace(/ /g, " ")} {tx(lang, "nuqta")} · {cb} {tx(lang, "brend")}</text>
          </g>}
        </svg>
        <p className="um-cap" aria-live="polite"><b>{tx(lang, cn)}</b> · {co.toLocaleString("ru-RU").replace(/\u00a0/g, " ")} {tx(lang, "nuqta")} · {cb} {tx(lang, "brend")}</p>
        <p className="um-src">{tx(lang, "Namuna maʼlumot · FSA tadqiqoti")} 2026</p>
      </div>
    </div>
  );
}
