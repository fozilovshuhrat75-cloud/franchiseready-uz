"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { BrandCardClient, PostCardClient } from "./cards";
import { LeadForm } from "./LeadForm";
import { ApplyButton } from "./Apply";
import { tx } from "@/lib/tx";

export function HeroSearch({ lang }: { lang: Lang }) {
  const r = useRouter();
  const [q, setQ] = useState("");
  const [s, setS] = useState("");
  const go = (e: FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (q.trim()) p.set("q", q.trim());
    if (s) p.set("s", s);
    r.push(`/${lang}/rating${p.size ? "?" + p : ""}`);
  };
  return (
    <form className="hs" role="search" onSubmit={go}>
      <label className="sr" htmlFor="hq">{tx(lang, "Brend nomi")}</label>
      <input id="hq" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx(lang, "Brend nomi, masalan: Çoyxona Plus")} autoComplete="off" />
      <label className="sr" htmlFor="hsec">{tx(lang, "Soha")}</label>
      <select id="hsec" value={s} onChange={(e) => setS(e.target.value)}>
        <option value="">{tx(lang, "Barça sohalar")}</option>
        {dl(lang).SECTORS.map((x) => <option key={x}>{x}</option>)}
      </select>
      <button className="btn b1" type="submit">{t(lang, "search")}</button>
    </form>
  );
}

type F = { q: string; s: string; inv: string; g: string; sort: string };
const EMPTY: F = { q: "", s: "", inv: "", g: "", sort: "sc" };

export function Catalog({ lang }: { lang: Lang }) {
  const sp = useSearchParams();
  const [f, setF] = useState<F>(EMPTY);
  useEffect(() => {
    setF({ q: sp.get("q") || "", s: sp.get("s") || "", inv: sp.get("inv") || "", g: sp.get("g") || "", sort: sp.get("sort") || "sc" });
  }, [sp]);
  const upd = (k: keyof F, v: string) => {
    const n = { ...f, [k]: v };
    setF(n);
    const p = new URLSearchParams();
    (Object.keys(n) as (keyof F)[]).forEach((key) => { if (n[key] && !(key === "sort" && n[key] === "sc")) p.set(key, n[key]); });
    history.replaceState(null, "", `${location.pathname}${p.size ? "?" + p : ""}`);
  };
  const list = useMemo(() => {
    const q = f.q.toLowerCase();
    const l = dl(lang).FRANCHISES.filter(
      (x) =>
        (!q || x.n.toLowerCase().includes(q) || x.no.toLowerCase().includes(q)) &&
        (!f.s || x.s === f.s) &&
        (!f.inv || x.inv[0] <= +f.inv) &&
        (!f.g || (f.g === "A" ? x.g === "A" : f.g === "B" ? "AB".includes(x.g) : x.g !== "—")),
    );
    const k: Record<string, (a: (typeof l)[0], b: (typeof l)[0]) => number> = {
      sc: (a, b) => b.sc - a.sc, inv: (a, b) => a.inv[0] - b.inv[0], pay: (a, b) => a.pay - b.pay, gr: (a, b) => b.gr - a.gr,
    };
    return l.slice().sort(k[f.sort] || k.sc);
  }, [f]);
  const Sel = ({ id, label, k, opts }: { id: string; label: string; k: keyof F; opts: [string, string][] }) => (
    <div className="fl">
      <label htmlFor={id}>{label}</label>
      <select id={id} value={f[k]} onChange={(e) => upd(k, e.target.value)}>
        {opts.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  );
  return (
    <>
      <div className="ftools">
        <div className="fl">
          <label htmlFor="fq">{tx(lang, "Qidiruv")}</label>
          <input id="fq" type="search" placeholder={tx(lang, "Brend nomi yoki sertifikat raqami")} value={f.q} onChange={(e) => upd("q", e.target.value)} />
        </div>
        <Sel id="fs" label={tx(lang, "Soha")} k="s" opts={[["", tx(lang, "Barçasi")], ...dl(lang).SECTORS.map((x) => [x, x] as [string, string])]} />
        <Sel id="fi" label={tx(lang, "Investitsiya")} k="inv" opts={[["", tx(lang, "Istalgan")], ["20", tx(lang, "$20 minggaça")], ["50", tx(lang, "$50 minggaça")], ["100", tx(lang, "$100 minggaça")]]} />
        <Sel id="fg" label={tx(lang, "Daraja")} k="g" opts={[["", tx(lang, "Barçasi")], ["A", tx(lang, "Faqat A")], ["B", "B va yuqori"], ["C", tx(lang, "Sertifikatlangan (C+)")]]} />
        <Sel id="fo" label={tx(lang, "Saralaş")} k="sort" opts={[["sc", tx(lang, "Ball böyiça")], ["inv", tx(lang, "Investitsiya (arzonidan)")], ["pay", tx(lang, "Qoplaniş (tezidan)")], ["gr", tx(lang, "Ösiş böyiça")]]} />
      </div>
      <div className="rbar">
        <span aria-live="polite">{list.length} {tx(lang, "ta franşiza topildi")}</span>
        <button className="btn b2" type="button" style={{ minHeight: 44 }} onClick={() => { setF(EMPTY); history.replaceState(null, "", location.pathname); }}>{tx(lang, "Filtrlarni tozalaş")}</button>
      </div>
      <div className="grid g3">
        {list.length ? list.map((x) => <BrandCardClient key={x.id} f={x} lang={lang} />) : (
          <div className="empty" style={{ gridColumn: "1/-1" }}>{tx(lang, "Bu filtrlarga mos franşiza topilmadi. Filtrlarni özgartiring.")}</div>
        )}
      </div>
    </>
  );
}

export function Slider({ items, label, lang }: { items: string[]; label: string; lang: Lang }) {
  const ref = useRef<HTMLDivElement>(null);
  const by = (d: number) => ref.current?.scrollBy({ left: d * ref.current.clientWidth * 0.8, behavior: "smooth" });
  return (
    <>
      <div className="sh">
        <h2>{label}</h2>
        <div className="sbtn">
          <button type="button" onClick={() => by(-1)} aria-label={tx(lang, "Oldingi")}>←</button>
          <button type="button" onClick={() => by(1)} aria-label={tx(lang, "Keyingi")}>→</button>
        </div>
      </div>
      <div className="slider" ref={ref} tabIndex={0} aria-label={label}
        onKeyDown={(e) => { if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); by(e.key === "ArrowRight" ? 1 : -1); } }}>
        {items.map((n, i) => <div key={i}>{n}</div>)}
      </div>
    </>
  );
}

export function NewsList({ lang }: { lang: Lang }) {
  const [cat, setCat] = useState<string>("all");
  const [n, setN] = useState(6);
  const l = dl(lang).NEWS.filter((x) => cat === "all" || x.c === cat);
  return (
    <>
      <div className="filters" role="group" aria-label={tx(lang, "Kategoriya")}>
        {(["all", "news", "articles", "events"] as const).map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => { setCat(c); setN(6); }}>
            {c === "all" ? t(lang, "all") : t(lang, `c${c}` as "cnews")}
          </button>
        ))}
      </div>
      <div className="news">{l.slice(0, n).map((x, i) => <PostCardClient key={x.s} n={x} i={i} lang={lang} />)}</div>
      {l.length > n && (
        <div className="center"><button className="btn b2" type="button" onClick={() => setN(n + 3)}>{t(lang, "showMore")}</button></div>
      )}
    </>
  );
}

export function CopyBox({ text, lang }: { text: string; lang: Lang }) {
  const [ok, setOk] = useState(false);
  return (
    <div className="cite">
      <code>{text}</code>
      <button className="btn b3" type="button" style={{ minHeight: 44 }}
        onClick={() => navigator.clipboard?.writeText(text).then(() => { setOk(true); setTimeout(() => setOk(false), 2000); })}>
        {ok ? t(lang, "copied") : t(lang, "copy")}
      </button>
    </div>
  );
}

export function Share({ title, path }: { title: string; path: string }) {
  const [url, setUrl] = useState(path);
  useEffect(() => setUrl(location.origin + path), [path]);
  const u = encodeURIComponent(url);
  const tt = encodeURIComponent(title);
  return (
    <div className="share">
      <a href={`https://t.me/share/url?url=${u}&text=${tt}`} target="_blank" rel="noopener noreferrer">Telegram</a>
      <a href={`https://www.facebook.com/sharer/sharer.php?u=${u}`} target="_blank" rel="noopener noreferrer">Facebook</a>
      <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${u}`} target="_blank" rel="noopener noreferrer">LinkedIn</a>
    </div>
  );
}

export function Quiz({ lang }: { lang: Lang }) {
  const [i, setI] = useState(0);
  const [a, setA] = useState<number[]>([]);
  const [done, setDone] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const reset = () => { setI(0); setA([]); setDone(false); };
  if (i < dl(lang).QUIZ.length) {
    const [q, o] = dl(lang).QUIZ[i];
    return (
      <div ref={box}>
        <div className="meta" style={{ justifyContent: "space-between" }}><b>{tx(lang, "Savol")} {i + 1} / {dl(lang).QUIZ.length}</b><span>{Math.round((i / dl(lang).QUIZ.length) * 100)}%</span></div>
        <div className="prog"><i style={{ width: `${(i / dl(lang).QUIZ.length) * 100}%` }} /></div>
        <h2 style={{ fontSize: "clamp(24px,3vw,34px)", marginTop: 28 }}>{q}</h2>
        <div className="opts" role="radiogroup" aria-label={q}>
          {o.map(([label], j) => (
            <button key={j} type="button" role="radio" aria-checked={a[i] === j} aria-pressed={a[i] === j} onClick={() => { const n = a.slice(); n[i] = j; setA(n); }}>
              <i />{label}
            </button>
          ))}
        </div>
        <div className="btns">
          <button className="btn b2" type="button" disabled={!i} onClick={() => setI(i - 1)}>← {tx(lang, "Orqaga")}</button>
          <button className="btn b1" type="button" disabled={a[i] == null} onClick={() => setI(i + 1)}>{i === dl(lang).QUIZ.length - 1 ? tx(lang, "Natijani oliş") : tx(lang, "Keyingi →")}</button>
        </div>
      </div>
    );
  }
  if (!done)
    return (
      <div className="fbox">
        <div className="kick">{tx(lang, "Natija tayyor")}</div>
        <h2>{tx(lang, "Natijani oliş uçun raqamingizni qoldiring")}</h2>
        <p className="mut">{tx(lang, "Ekspertimiz natija böyiça bepul izoh berişi mumkin.")}</p>
        <LeadForm lang={lang} source={tx(lang, "Franşiza testi")} variant="quiz" submitLabel={tx(lang, "Natijani köriş")} onDone={() => setDone(true)} />
      </div>
    );
  const s = a.reduce((m, j, k) => m + dl(lang).QUIZ[k][1][j][1], 0);
  const L = s >= 85 ? dl(lang).LEVELS[0] : s >= 70 ? dl(lang).LEVELS[1] : s >= 50 ? dl(lang).LEVELS[2] : dl(lang).LEVELS[3];
  const weak = a.map((j, k) => [k, dl(lang).QUIZ[k][1][j][1]]).filter((x) => x[1] < 7).map((x) => dl(lang).QUIZ[x[0]][0]);
  return (
    <div className="grid g2" style={{ gap: 40, alignItems: "start" }}>
      <div>
        <div className="kick">{tx(lang, "Sizning natijangiz")}</div>
        <div className="res-score">{s}<span style={{ fontSize: ".3em", color: "var(--mut)" }}>/100</span></div>
        <div className="prog" style={{ margin: "18px 0" }}><i style={{ width: `${s}%` }} /></div>
        <h2 style={{ fontSize: 28 }}>{L.g === "—" ? "" : L.g + " — "}{L.n}</h2>
        <p className="mut">{s >= 70 ? tx(lang, "Franşiza asosiy mezonlarga mos. Şartnomani imzolaşdan oldin baribir mustaqil tekşiruv ötkazing.") : tx(lang, "Muhim xavflar bor. Sotib olişdan oldin françayzerdan qöşimça hujjatlar sörang yoki FSA tekşiruviga murojaat qiling.")}</p>
        <div className="btns">
          <ApplyButton source={tx(lang, "Test natijasi")} title={tx(lang, "Investorlar uçun franşiza tekşiruvi")}>{tx(lang, "Ekspert tekşiruvi")}</ApplyButton>
          <button className="btn b2" type="button" onClick={reset}>{tx(lang, "Qaytadan")}</button>
        </div>
      </div>
      <div className="card">
        <h3>{tx(lang, "Eʼtibor beriş kerak")}</h3>
        {weak.length ? <ul style={{ paddingLeft: 18, color: "var(--mut)", margin: 0 }}>{weak.map((w) => <li key={w} style={{ marginBottom: 8 }}>{w}</li>)}</ul> : <p style={{ margin: 0 }}>{tx(lang, "Barça javoblar yaxşi.")}</p>}
        <p style={{ marginTop: 16 }}><Link className="lnk" href={`/${lang}/rating`}>{tx(lang, "Reytingdagi franşizalarni köriş →")}</Link></p>
      </div>
    </div>
  );
}
