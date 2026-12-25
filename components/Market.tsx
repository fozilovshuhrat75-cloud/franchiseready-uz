"use client";
import "@/app/fix14.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { dl, fnum } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";

type View = "sec" | "br";
const DONUT = ["#FF5200", "#7a83ff", "#ffc627", "#8a8a85", "#d9d9d4"];

/* Home "market in numbers": one dashboard card with two switchable charts, animated on view and on switch. */
export function MarketPulse({ lang }: { lang: Lang }) {
  const R = dl(lang).RESEARCH;
  const [v, setV] = useState<View>("sec");
  const [on, setOn] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const sMax = Math.max(...R.sectors.map((s) => s[1]));
  let acc = 0;
  const donut = R.branches.map(([, p], i) => { const a = acc; acc += p; return `${DONUT[i]} ${a}% ${acc}%`; }).join(",");
  const tabs: [View, string][] = [["sec", tx(lang, "Sohalar boʻyicha")], ["br", tx(lang, "Nuqtalar soni boʻyicha")]];
  const src = tx(lang, "FSA tadqiqoti, dekabr 2026");

  return (
    <div className="mp" ref={box}>
      <div className="mp-l">
        <div className="kick">{tx(lang, "Tadqiqot ·")} {R.asOf}</div>
        <h2>{tx(lang, "Bozor raqamlarda")}</h2>
        <p className="lead">{R.summary}</p>
        <div className="mp-k">
          {R.home.map(([n, suf, l], i) => (
            <div key={l} className={i === 0 ? "hl" : ""}><b className="rs-num">{fnum(lang, n)}{suf}</b>{" "}<span>{l}</span></div>
          ))}
        </div>
        <div className="mp-btns"><Link className="btn b3 arrow" href={`/${lang}/research`}>{tx(lang, "Tadqiqotni oʻqish")}</Link><Link className="mp-meth" href={`/${lang}/research#metodika`}>{tx(lang, "Metodologiya")} →</Link></div>
      </div>

      <div className={`mp-card${on ? " on" : ""}`}>
        <div className="mp-top">
          <div role="tablist" aria-label={tx(lang, "Grafik")} className="mp-tabs">
            {tabs.map(([k, l]) => (
              <button key={k} role="tab" type="button" aria-selected={v === k} onClick={() => setV(k)}>{l}</button>
            ))}
          </div>
          <span className="mp-src">{src}</span>
        </div>

        <div className="mp-stage" key={v} role="tabpanel">
          {v === "sec" && (
            <>
              <p className="mp-cap">{tx(lang, "Franshiza tarmoqlari sohalar boʻyicha, %")}</p>
              <ul className="mp-bars">
                {R.sectors.map(([n, p], i) => (
                  <li key={n} style={{ ["--w" as string]: `${(p / sMax) * 100}%`, ["--d" as string]: i }}>
                    <span className="mp-n" title={n}>{n.split(" (")[0]}</span>
                    <span className="mp-t"><i /></span>
                    <b className="rs-num">{fnum(lang, p, 1)}%</b>
                  </li>
                ))}
              </ul>
            </>
          )}
          {v === "br" && (
            <>
              <p className="mp-cap">{tx(lang, "Brendlar savdo nuqtalari soni boʻyicha, %")}</p>
              <div className="mp-donut">
                <div className="mp-ring" style={{ background: `conic-gradient(${donut})` }}>
                  <span><b className="rs-num">{R.multi}%</b>{" "}<small>{tx(lang, "2+ nuqta")}</small></span>
                </div>
                <ul>
                  {R.branches.map(([n, p], i) => (
                    <li key={n}><i style={{ background: DONUT[i] }} /><span>{n}</span>{" "}<b className="rs-num">{fnum(lang, p, 1)}%</b></li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
