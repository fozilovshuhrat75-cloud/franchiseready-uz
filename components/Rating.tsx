"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { dl, usd, type Franchise } from "@/lib/data";
import { type Lang } from "@/lib/i18n";
import { tx, unit } from "@/lib/tx";
import { BrandCard, Grade, Ring } from "./ui";
import { CompareButton } from "./Compare";
import "@/app/fix9.css";

type F = { q: string; s: string; inv: string; g: string; sort: string; v: string };
const EMPTY: F = { q: "", s: "", inv: "", g: "", sort: "sc", v: "" };
const GK = ["A", "B", "C", "X"] as const;

const PRESETS: { k: string; i: string; t: string; d: string; f: Partial<F> }[] = [
  { k: "top", i: "F1", t: "Eng ishonchlilar", d: "Faqat MOS-F1 daraja, 85+ ball", f: { g: "A" } },
  { k: "cheap", i: "$", t: "Kam sarmoya bilan", d: "$20 minggacha investitsiya", f: { inv: "20" } },
  { k: "fast", i: "⏱", t: "Tez qoplanadigan", d: "Qoplanish muddati boʻyicha", f: { sort: "pay" } },
  { k: "big", i: "↗", t: "Koʻp nuqtali tarmoqlar", d: "Nuqtalar soni boʻyicha", f: { sort: "loc" } },
];

/* Global rank by score, so "#1" means the same thing whatever the filters are. */
const rankMap = (l: Franchise[]) => new Map(l.slice().sort((a, b) => b.sc - a.sc).map((x, i) => [x.id, i + 1]));

export function Catalog({ lang }: { lang: Lang }) {
  const D = dl(lang);
  const all = D.FRANCHISES;
  const rank = useMemo(() => rankMap(all), [all]);
  const sp = useSearchParams();
  const [f, setF] = useState<F>(EMPTY);
  useEffect(() => {
    const g = sp.get("g") || "";
    setF({ q: sp.get("q") || "", s: sp.get("s") || "", inv: sp.get("inv") || "", g: GK.includes(g as "A") ? g : "", sort: sp.get("sort") || "sc", v: sp.get("v") === "t" ? "t" : "" });
  }, [sp]);
  const upd = (patch: Partial<F>) => {
    const n = { ...f, ...patch };
    setF(n);
    const p = new URLSearchParams();
    (Object.keys(n) as (keyof F)[]).forEach((k) => { if (n[k] && !(k === "sort" && n[k] === "sc")) p.set(k, n[k]); });
    history.replaceState(null, "", `${location.pathname}${p.size ? "?" + p : ""}`);
  };
  const base = (skip: "s" | "g" | "") => all.filter((x) => {
    const q = f.q.trim().toLowerCase();
    return (!q || x.n.toLowerCase().includes(q) || x.no.toLowerCase().includes(q) || x.s.toLowerCase().includes(q) || x.c.toLowerCase().includes(q))
      && (skip === "s" || !f.s || x.s === f.s)
      && (!f.inv || x.inv[0] <= +f.inv)
      && (skip === "g" || !f.g || x.gk === f.g);
  });
  const list = useMemo(() => {
    const k: Record<string, (a: Franchise, b: Franchise) => number> = {
      sc: (a, b) => b.sc - a.sc, inv: (a, b) => a.inv[0] - b.inv[0], pay: (a, b) => a.pay - b.pay, gr: (a, b) => b.gr - a.gr, loc: (a, b) => b.loc - a.loc,
    };
    return base("").sort(k[f.sort] || k.sc);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f, all]);
  const secCount = base("s").reduce<Record<string, number>>((m, x) => ((m[x.s] = (m[x.s] || 0) + 1), m), {});
  const gCount = base("g").reduce<Record<string, number>>((m, x) => ((m[x.gk] = (m[x.gk] || 0) + 1), m), {});
  const active = !!(f.q || f.s || f.inv || f.g);
  const gName = (k: string) => (k === "X" ? D.LEVELS[3].n : `${D.LEVELS["ABC".indexOf(k)].g} · ${D.LEVELS["ABC".indexOf(k)].n}`);

  return (
    <div className="rk">
      <div className="rk-pre" role="group" aria-label={tx(lang, "Tez tanlov")}>
        <b>{tx(lang, "Nimani qidiryapsiz?")}</b>
        <div>
          {PRESETS.map((p) => {
            const on = (Object.keys(p.f) as (keyof F)[]).every((k) => f[k] === p.f[k]) && !f.q;
            return (
              <button key={p.k} type="button" aria-pressed={on} onClick={() => upd(on ? { ...EMPTY, v: f.v } : { ...EMPTY, v: f.v, ...p.f })}>
                <span className="rk-pi" aria-hidden="true">{p.i}</span>
                <span><b>{tx(lang, p.t)}</b><small>{tx(lang, p.d)}</small></span>
              </button>
            );
          })}
        </div>
      </div>
      <div className="rk-tools" role="search">
        <div className="rk-row">
          <label className="rk-q">
            <span>{tx(lang, "Qidiruv")}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></svg>
            <input type="search" placeholder={tx(lang, "Brend, soha yoki shahar")} value={f.q} onChange={(e) => upd({ q: e.target.value })} />
          </label>
          <label className="rk-sel">
            <span>{tx(lang, "Investitsiya")}</span>
            <select value={f.inv} onChange={(e) => upd({ inv: e.target.value })}>
              <option value="">{tx(lang, "Istalgan")}</option>
              <option value="20">{tx(lang, "$20 minggacha")}</option>
              <option value="50">{tx(lang, "$50 minggacha")}</option>
              <option value="100">{tx(lang, "$100 minggacha")}</option>
            </select>
          </label>
          <label className="rk-sel">
            <span>{tx(lang, "Saralash")}</span>
            <select value={f.sort} onChange={(e) => upd({ sort: e.target.value })}>
              <option value="sc">{tx(lang, "Ball boʻyicha")}</option>
              <option value="inv">{tx(lang, "Investitsiya (arzonidan)")}</option>
              <option value="pay">{tx(lang, "Qoplanish (tezidan)")}</option>
              <option value="loc">{tx(lang, "Nuqtalar soni boʻyicha")}</option>
              <option value="gr">{tx(lang, "Oʻsish boʻyicha")}</option>
            </select>
          </label>
        </div>
        <div className="rk-chips" role="group" aria-label={tx(lang, "Soha")}>
          <b>{tx(lang, "Soha")}</b>
          <div>
            <button type="button" aria-pressed={!f.s} onClick={() => upd({ s: "" })}>{tx(lang, "Barchasi")}</button>
            {D.SECTORS.map((s) => (
              <button key={s} type="button" aria-pressed={f.s === s} disabled={!secCount[s] && f.s !== s} onClick={() => upd({ s: f.s === s ? "" : s })}>
                {s}<i>{secCount[s] || 0}</i>
              </button>
            ))}
          </div>
        </div>
        <div className="rk-chips" role="group" aria-label={tx(lang, "Daraja")}>
          <b>{tx(lang, "Daraja")}</b>
          <div>
            <button type="button" aria-pressed={!f.g} onClick={() => upd({ g: "" })}>{tx(lang, "Barchasi")}</button>
            {GK.map((k) => (
              <button key={k} type="button" className={`g${k}`} aria-pressed={f.g === k} disabled={!gCount[k] && f.g !== k} onClick={() => upd({ g: f.g === k ? "" : k })}>
                <em />{gName(k)}<i>{gCount[k] || 0}</i>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rk-bar">
        <p aria-live="polite"><b>{list.length}</b> {tx(lang, "ta franshiza")}{active && <> · <button type="button" className="rk-clr" onClick={() => { setF({ ...EMPTY, v: f.v }); history.replaceState(null, "", location.pathname + (f.v ? "?v=t" : "")); }}>{tx(lang, "Filtrlarni tozalash")} ×</button></>}</p>
        <div className="rk-view" role="group" aria-label={tx(lang, "Koʻrinish")}>
          <button type="button" aria-pressed={f.v !== "t"} onClick={() => upd({ v: "" })}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" /><rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" /><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" /></svg>
            {tx(lang, "Kartalar")}
          </button>
          <button type="button" aria-pressed={f.v === "t"} onClick={() => upd({ v: "t" })}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h18M3 12h18M3 19h18" /></svg>
            {tx(lang, "Jadval")}
          </button>
        </div>
      </div>

      {!list.length ? (
        <div className="rk-empty">
          <b>{tx(lang, "Bu filtrlarga mos franshiza topilmadi.")}</b>
          <p>{tx(lang, "Filtrlarni oʻzgartiring yoki barchasini koʻrsating.")}</p>
          <button className="btn b2" type="button" onClick={() => { setF({ ...EMPTY, v: f.v }); history.replaceState(null, "", location.pathname); }}>{tx(lang, "Filtrlarni tozalash")}</button>
        </div>
      ) : f.v === "t" ? (
        <div className="rk-tbl">
          <table>
            <thead>
              <tr>
                <th>#</th><th>{tx(lang, "Brend")}</th><th>{tx(lang, "Ball")}</th><th>{tx(lang, "Daraja")}</th>
                <th>{tx(lang, "Investitsiya")}</th><th>{tx(lang, "Qoplanish")}</th><th>{tx(lang, "Nuqtalar")}</th><th><span className="sr">{tx(lang, "Solishtirish")}</span></th>
              </tr>
            </thead>
            <tbody>
              {list.map((x) => (
                <tr key={x.id}>
                  <td className="rk-r">{rank.get(x.id)}</td>
                  <td>
                    <Link href={`/${lang}/rating/${x.id}`} className="rk-b">
                      <span className="blogo">{x.ini}</span>
                      <span><b>{x.n}</b><small>{x.s} · {x.c}</small></span>
                    </Link>
                  </td>
                  <td><Ring f={x} /></td>
                  <td><Grade f={x} lang={lang} /></td>
                  <td><b>{usd(x.inv, lang)}</b></td>
                  <td><b>{x.pay} {unit(lang, "mo")}</b></td>
                  <td><b>{x.loc}</b></td>
                  <td><CompareButton id={x.id} label={tx(lang, "Solishtirish")} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid g3 rk-grid">
          {list.map((x) => <BrandCard key={x.id} f={x} lang={lang} rank={rank.get(x.id)} />)}
        </div>
      )}
    </div>
  );
}

/* Small server-safe summary for the page head. */
export function RatingStats({ lang }: { lang: Lang }) {
  const D = dl(lang);
  const all = D.FRANCHISES;
  const avg = Math.round(all.reduce((a, x) => a + x.sc, 0) / all.length);
  const outlets = all.reduce((a, x) => a + x.loc, 0);
  const ex = all.slice().sort((a, b) => b.sc - a.sc)[0];
  return (
    <>
      <p className="rk-sum">
        <span><b>{all.length}</b> {tx(lang, "brend baholangan")}</span>
        <span><b>{avg}</b> {tx(lang, "oʻrtacha ball")}</span>
        <span><b>{outlets}</b> {tx(lang, "faol nuqta")}</span>
      </p>
      <aside className="rk-guide" aria-label={tx(lang, "Reytingni qanday oʻqish")}>
        <b className="rk-guide-h">{tx(lang, "Reytingni qanday oʻqish")}</b>
        <ol>
          <li>
            <span className="rk-gi"><Ring f={ex} /></span>
            <div><b>{tx(lang, "Ball — 100 dan")}</b><p>{tx(lang, "FSA ekspertlari hujjatlar va joyida audit asosida 10 mezon boʻyicha bergan baho. Qancha yuqori — shuncha ishonchli.")}</p></div>
          </li>
          <li>
            <span className="rk-gi rk-gl"><i className="gA">F1</i><i className="gB">F2</i><i className="gC">F3</i></span>
            <div><b>{tx(lang, "Daraja — ball oralıgʻı")}</b><p>{tx(lang, "MOS-F1: 85+ namunaviy · MOS-F2: 70+ mos · MOS-F3: 50+ shartli mos. 50 dan past — sertifikat yoʻq.")}</p></div>
          </li>
          <li>
            <span className="rk-gi rk-gt">{ex.pay}<small>{unit(lang, "mo")}</small></span>
            <div><b>{tx(lang, "Qoplanish — pul qaytish muddati")}</b><p>{tx(lang, "Kiritgan investitsiyangiz ishlayotgan nuqtalar hisobotiga koʻra taxminan necha oyda qaytadi.")}</p></div>
          </li>
        </ol>
      </aside>
    </>
  );
}
