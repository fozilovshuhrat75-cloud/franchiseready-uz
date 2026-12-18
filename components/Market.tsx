"use client";
import "@/app/fix14.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { dl } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";

type View = "sec" | "yr" | "br";
const DONUT = ["#FF5200", "#333dec", "#ffc627", "#8a8a85"];

/* Home "market in numbers": one dashboard card with three switchable charts, animated on view and on switch. */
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
  const yMax = Math.max(...R.years.map((y) => y[1]));
  const sMax = Math.max(...R.sectors.map((s) => s[1]));
  const first = R.years[0][1], last = R.years[R.years.length - 1][1];
  const growth = Math.round(((last - first) / first) * 100);
  let acc = 0;
  const donut = R.branches.map(([, p], i) => { const a = acc; acc += p; return `${DONUT[i]} ${a}% ${acc}%`; }).join(",");
  const tabs: [View, string][] = [["sec", tx(lang, "Sohalar")], ["yr", tx(lang, "Oʻsish")], ["br", tx(lang, "Filiallar")]];
  const pts = R.years.map(([, n], i) => `${(i / (R.years.length - 1)) * 100},${100 - (n / yMax) * 88}`).join(" ");

  return (
    <div className="mp" ref={box}>
      <div className="mp-l">
        <div className="kick">{tx(lang, "Tadqiqot ·")} {R.year}</div>
        <h2>{tx(lang, "Bozor raqamlarda")}</h2>
        <p className="lead">{R.summary}</p>
        <div className="mp-k">
          {R.kpis.slice(0, 4).map(([n, l, h]) => (
            <div key={l} className={h ? "hl" : ""}><b>{n}</b><span>{l}</span></div>
          ))}
        </div>
        <Link className="btn b3 arrow" href={`/${lang}/research`}>{tx(lang, "Tadqiqotni oʻqish")}</Link>
      </div>

      <div className={`mp-card${on ? " on" : ""}`}>
        <div className="mp-top">
          <div role="tablist" aria-label={tx(lang, "Grafik")} className="mp-tabs">
            {tabs.map(([k, l]) => (
              <button key={k} role="tab" type="button" aria-selected={v === k} onClick={() => setV(k)}>{l}</button>
            ))}
          </div>
          <span className="mp-src">FSA · {R.year}</span>
        </div>

        <div className="mp-stage" key={v} role="tabpanel">
          {v === "sec" && (
            <>
              <p className="mp-cap">{tx(lang, "Franshiza brendlari sohalar boʻyicha, %")}</p>
              <ul className="mp-bars">
                {R.sectors.map(([n, p], i) => (
                  <li key={n} style={{ ["--w" as string]: `${(p / sMax) * 100}%`, ["--d" as string]: i }}>
                    <span className="mp-n">{n}</span>
                    <span className="mp-t"><i /></span>
                    <b>{p}%</b>
                  </li>
                ))}
              </ul>
            </>
          )}
          {v === "yr" && (
            <>
              <p className="mp-cap">{tx(lang, "Faol franshiza brendlari soni")} <em>+{growth}% · {R.years[0][0]}–{R.years[R.years.length - 1][0]}</em></p>
              <div className="mp-cols">
                <svg className="mp-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={pts} /></svg>
                {R.years.map(([y, n], i) => (
                  <div key={y} className={i === R.years.length - 1 ? "last" : ""} style={{ ["--h" as string]: `${(n / yMax) * 88}%`, ["--d" as string]: i }}>
                    <b>{n}</b><i /><span>{y}</span>
                  </div>
                ))}
              </div>
            </>
          )}
          {v === "br" && (
            <>
              <p className="mp-cap">{tx(lang, "Brendlar filiallar soni boʻyicha, %")}</p>
              <div className="mp-donut">
                <div className="mp-ring" style={{ background: `conic-gradient(${donut})` }}>
                  <span><b>{R.kpis.find((k) => k[0].includes("%") && k[1].includes("2+"))?.[0] ?? "64%"}</b><small>{tx(lang, "2+ filialli")}</small></span>
                </div>
                <ul>
                  {R.branches.map(([n, p], i) => (
                    <li key={n}><i style={{ background: DONUT[i] }} /><span>{n}</span><b>{p}%</b></li>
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
