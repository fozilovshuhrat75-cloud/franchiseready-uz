"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react";
import { levelOf, usd, usdOne, type Franchise, dl } from "@/lib/data";
import { tx, unit } from "@/lib/tx";
import type { Lang } from "@/lib/i18n";

type Ctx = { ids: string[]; toggle: (id: string) => void; clear: () => void; msg: string };
const C = createContext<Ctx>({ ids: [], toggle: () => {}, clear: () => {}, msg: "" });
const KEY = "fsa-cmp";
const MAX = 3;

export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const [msg, setMsg] = useState("");
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || "[]");
      if (Array.isArray(v)) setIds(v.filter((id) => dl("uz").FRANCHISES.some((f) => f.id === id)).slice(0, MAX));
    } catch {}
  }, []);
  const save = (v: string[]) => {
    setIds(v);
    try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {}
  };
  const toggle = useCallback((id: string) => {
    setMsg("");
    setIds((cur) => {
      let next: string[];
      if (cur.includes(id)) next = cur.filter((x) => x !== id);
      else if (cur.length >= MAX) { setMsg("3 tagacha franshiza solishtiriladi"); return cur; }
      else next = [...cur, id];
      try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);
  return <C.Provider value={{ ids, toggle, clear: () => save([]), msg }}>{children}</C.Provider>;
}

export const useCompare = () => useContext(C);

export function CompareButton({ id, label, big, removeLabel }: { id: string; label: string; big?: boolean; removeLabel?: string }) {
  const { ids, toggle } = useCompare();
  const on = ids.includes(id);
  return (
    <button type="button" className="cmp" aria-pressed={on} onClick={() => toggle(id)} style={big ? { minHeight: 50, padding: "0 20px", fontSize: 15 } : undefined}>
      <i />
      {on && removeLabel ? removeLabel : label}
    </button>
  );
}

export function CompareBar({ lang, label }: { lang: Lang; label: string }) {
  const { ids, clear, msg } = useCompare();
  const path = usePathname();
  if (!ids.length || path.endsWith("/compare")) return null;
  const names = ids.map((id) => dl(lang).FRANCHISES.find((f) => f.id === id)?.n).join(", ");
  return (
    <div className="cbar" role="region" aria-label={label}>
      <span className="nm">{msg ? tx(lang, msg) : names}</span>
      <button type="button" className="cl" onClick={clear}>{tx(lang, "Tozalash")}</button>
      <Link className="btn b1" href={`/${lang}/compare`}>{label} ({ids.length})</Link>
    </div>
  );
}

export function CompareTable({ lang }: { lang: Lang }) {
  const { ids, toggle } = useCompare();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const list = ids.map((id) => dl(lang).FRANCHISES.find((f) => f.id === id)).filter(Boolean) as Franchise[];
  if (!ready) return null;
  if (list.length < 2)
    return (
      <div className="empty">
        {tx(lang, "Solishtirish uchun reytingdan kamida 2 ta franshiza tanlang (3 tagacha).")}
        <div className="btns" style={{ justifyContent: "center", marginTop: 20 }}>
          <Link className="btn b3" href={`/${lang}/rating`}>{tx(lang, "Reytingga oʻtish")}</Link>
        </div>
      </div>
    );
  const Row = ({ label, vals, fmt, low }: { label: string; vals: number[]; fmt: (v: number, f: Franchise) => ReactNode; low?: boolean }) => {
    const m = low ? Math.min(...vals) : Math.max(...vals);
    const allSame = vals.every((v) => v === m);
    return (
      <tr>
        <td>{label}</td>
        {vals.map((v, i) => (
          <td key={i} className={v === m && !allSame ? "best" : ""}>{fmt(v, list[i])}</td>
        ))}
      </tr>
    );
  };
  const Text = ({ label, get }: { label: string; get: (f: Franchise) => ReactNode }) => (
    <tr><td>{label}</td>{list.map((f) => <td key={f.id}>{get(f)}</td>)}</tr>
  );
  return (
    <div className="tbl">
      <table className="ctbl">
        <thead>
          <tr>
            <th />
            {list.map((f) => (
              <th key={f.id}>
                <span className="blogo">{f.ini}</span>
                <Link href={`/${lang}/rating/${f.id}`} style={{ fontSize: 18, color: "var(--ink)" }}>{f.n}</Link>
                <div style={{ marginTop: 10 }}>
                  <span className={`ring g${f.gk}`} style={{ ["--p" as string]: f.sc }}><b>{f.sc}</b></span>
                </div>
                <button type="button" className="cmp" aria-pressed="true" onClick={() => toggle(f.id)} style={{ marginTop: 10 }}><i />{tx(lang, "Olib tashlash")}</button>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <Row label={tx(lang, "Umumiy ball")} vals={list.map((f) => f.sc)} fmt={(v) => `${v} / 100`} />
          <Text label={tx(lang, "Daraja")} get={(f) => <span className={`gr g${f.gk}`}>{f.g === "—" ? tx(lang, "Mos emas") : `${f.g} · ${levelOf(f, lang).n}`}</span>} />
          <Text label={tx(lang, "Soha")} get={(f) => f.s} />
          <Row label={tx(lang, "Investitsiya")} vals={list.map((f) => f.inv[0])} fmt={(_, f) => usd(f.inv, lang)} low />
          <Row label={tx(lang, "Paushal")} vals={list.map((f) => f.fee)} fmt={(v) => usdOne(v, lang)} low />
          <Text label={tx(lang, "Royalti")} get={(f) => f.roy} />
          <Row label={tx(lang, "Qoplanish")} vals={list.map((f) => f.pay)} fmt={(v) => `${v} ${unit(lang, "mo")}`} low />
          <Row label={tx(lang, "Nuqtalar")} vals={list.map((f) => f.loc)} fmt={(v) => v} />
          <Row label={tx(lang, "Yillik oʻsish")} vals={list.map((f) => f.gr)} fmt={(v) => `+${v}%`} />
          <Row label={tx(lang, "Yopilgan nuqtalar")} vals={list.map((f) => f.cl)} fmt={(v) => v} low />
          {dl(lang).CRIT.map((c, i) => (
            <Row key={i} label={c.t} vals={list.map((f) => f.cs[i])} fmt={(v) => `${v} / ${c.w}`} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
