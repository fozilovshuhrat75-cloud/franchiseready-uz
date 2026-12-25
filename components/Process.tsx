"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { type Lang } from "@/lib/i18n";
import { tx, unit } from "@/lib/tx";
import "@/app/fix11.css";

/* How FSA evaluates a franchise: five steps as tabs that advance on their own.
   One screen tall, no scroll-jacking; the visitor can click any step at any time. */

type Step = { t: string; p: string; href: string };
const DUR = 6500;

function Visual({ k, lang }: { k: number; lang: Lang }) {
  if (k === 0) {
    const rows: [string, "ok" | "warn"][] = [["Franshiza shartnomasi", "ok"], ["Bir nuqtaning P&L hisoboti", "ok"], ["Operatsion qoʻllanma", "ok"], ["Royalti va qoʻshimcha toʻlovlar", "warn"]];
    return (
      <div className="pv pv-doc">
        <div className="pv-h"><span>{tx(lang, "Hujjatlar tahlili")}</span>{" "}<b>3/4</b></div>
        {rows.map(([r, s], i) => (
          <div key={r} className={`pv-row ${s}`} style={{ ["--d" as string]: i }}>
            <i>{s === "ok" ? "✓" : "!"}</i>{" "}<span>{tx(lang, r)}</span>
            {s === "warn" && <em>{tx(lang, "Yashirin toʻlov topildi")}</em>}
          </div>
        ))}
      </div>
    );
  }
  if (k === 1) {
    const bars: [string, number, string][] = [[tx(lang, "Franchayzor vaʼdasi"), 12, "a"], [tx(lang, "Filiallar raqamlari boʻyicha"), 18, "b"]];
    return (
      <div className="pv pv-fin">
        <div className="pv-h"><span>{tx(lang, "Qoplanish muddati")}</span>{" "}<b>+6 {unit(lang, "mo")}</b></div>
        {bars.map(([l, v, c], i) => (
          <div key={l} className={`pv-bar ${c}`} style={{ ["--d" as string]: i }}>
            <span>{l}</span>
            <div><i style={{ width: `${(v / 20) * 100}%` }} /><b>{v} {unit(lang, "mo")}</b></div>
          </div>
        ))}
        <p className="pv-note">{tx(lang, "Raqamlar vaʼda bilan emas, amaldagi filiallar hisoboti bilan tekshiriladi.")}</p>
      </div>
    );
  }
  if (k === 2) {
    const items = ["Standartlar kitobi", "Xodimlar oʻqitilgani", "Mahsulot sifati", "Kassa va hisobot", "Mijoz tajribasi"];
    return (
      <div className="pv pv-aud">
        <div className="pv-h"><span>{tx(lang, "Joyida audit")}</span>{" "}<b>5/5</b></div>
        <div className="pv-prog"><i /></div>
        {items.map((r, i) => (
          <div key={r} className="pv-row ok" style={{ ["--d" as string]: i }}><i>✓</i>{" "}<span>{tx(lang, r)}</span></div>
        ))}
      </div>
    );
  }
  if (k === 3) {
    const v = [10, 14, 13, 9, 9, 9, 9, 9, 4, 5], w = [10, 15, 15, 10, 10, 10, 10, 10, 5, 5];
    return (
      <div className="pv pv-score">
        <div className="pv-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle className="f" cx="60" cy="60" r="52" pathLength="100" /></svg><b>91<small>/100</small></b></div>
        <div className="pv-cols">
          {v.map((x, i) => <span key={i} style={{ ["--h" as string]: `${(x / w[i]) * 100}%`, ["--d" as string]: i }} title={`${x}/${w[i]}`} />)}
        </div>
        <p className="pv-note">{tx(lang, "10 mezon · har bir ball qayerdan kelgani koʻrinadi")}</p>
      </div>
    );
  }
  return (
    <div className="pv pv-cert">
      <div className="cc">
        <span className="cc-g">MOS-F3</span>
        <span className="cc-t">FSA · {tx(lang, "Sertifikat")}</span>
        <b>{tx(lang, "Sizning brendingiz")}</b>
        <span className="cc-no">FSA · {tx(lang, "reyestr raqami")}</span>
        <span className="cc-ok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 5 5 9-10" /></svg>{tx(lang, "Reyestrda tekshiriladi")}</span>
        <i className="shine" />
      </div>
      <p className="pv-note">{tx(lang, "Franchayzi sertifikatni raqami boʻyicha bir bosishda tekshiradi.")}</p>
    </div>
  );
}

export function Process({ lang, steps, cta }: { lang: Lang; steps: Step[]; cta: string }) {
  const [i, setI] = useState(0);
  const [run, setRun] = useState(false);
  const [hold, setHold] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const [tick, setTick] = useState(0);

  // start only when visible; respect reduced motion
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setRun(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!run || hold) return;
    const t = setTimeout(() => setI((x) => (x + 1) % steps.length), DUR);
    return () => clearTimeout(t);
  }, [i, run, hold, steps.length, tick]);
  // keep the active tab visible in the horizontal tab row on phones (no page scroll)
  const tabs = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = tabs.current, b = row?.children[i] as HTMLElement | undefined;
    if (!row || !b || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: b.offsetLeft - (row.clientWidth - b.offsetWidth) / 2, behavior: "smooth" });
  }, [i]);
  const pick = (k: number) => { setI(k); setTick((x) => x + 1); };
  const pad = (v: number) => String(v).padStart(2, "0");
  const s = steps[i];

  return (
    <section ref={ref} className="pr-s" data-k={i} aria-labelledby="pr-h">
      <div className="w">
        <div className="pr-head">
          <div>
            <span className="bt-pill"><i />{tx(lang, "Qanday baholaymiz")}</span>
            <h2 id="pr-h">{tx(lang, "5 bosqich. Bitta ochiq natija.")}</h2>
          </div>
          <p>{tx(lang, "Har bir franshiza bir xil yoʻldan oʻtadi: hujjatdan sertifikatgacha. Batafsil koʻrish uchun bosqichni tanlang.")}</p>
        </div>

        <div className={`pr${run && !hold ? " run" : ""}`} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <div ref={tabs} className="pr-tabs" role="tablist" aria-label={tx(lang, "Baholash bosqichlari")}>
            {steps.map((x, k) => (
              <button key={x.t} type="button" role="tab" id={`pr-t${k}`} aria-selected={k === i} aria-controls="pr-panel"
                className={k < i ? "past" : undefined} onClick={() => pick(k)}>
                <em>{pad(k + 1)}</em>{" "}
                <span className="pr-tt">{x.t}</span>{" "}
                <span className="pr-tp">{x.p}</span>
                <i className="pr-bar"><s key={`${i}-${tick}`} /></i>
              </button>
            ))}
          </div>

          <div className="pr-stage" id="pr-panel" role="tabpanel" aria-labelledby={`pr-t${i}`}>
            <div className="pr-glow" aria-hidden="true" />
            <div className="pr-vis" key={i}><Visual k={i} lang={lang} /></div>
            <p className="pr-mtxt" key={`m${i}`}>{s.p}</p>
            <div className="pr-foot">
              <span><b>{pad(i + 1)}</b> / {pad(steps.length)} · {s.t}</span>
              <Link href={s.href}>{cta} <span aria-hidden="true">→</span></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
