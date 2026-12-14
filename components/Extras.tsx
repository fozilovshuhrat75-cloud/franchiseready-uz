"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CONTACT, FRANCHISES, LEVELS } from "@/lib/data";
import type { Lang } from "@/lib/i18n";

/* ---------- Ball shkalasi (spidometr) ---------- */
const GAUGE = [
  { v: 93, c: "#1F8A4C" },
  { v: 77, c: "#7DBB2E" },
  { v: 60, c: "#E0A100" },
  { v: 30, c: "#C8321E" },
];

export function Gauge() {
  const [i, setI] = useState(0);
  const [n, setN] = useState(0);
  const auto = useRef(true);
  const v = GAUGE[i].v;
  useEffect(() => {
    const id = setInterval(() => { if (auto.current) setI((k) => (k + 1) % GAUGE.length); }, 2600);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    let raf = 0;
    const from = n, t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 700), e = 1 - Math.pow(1 - p, 3);
      setN(Math.round(from + (v - from) * e));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [v]);
  const pick = (k: number) => { auto.current = false; setI(k); };
  const L = LEVELS[i];
  return (
    <div className="gauge-wrap">
      <div>
        <div className="kick">Natija</div>
        <h2>Ball qaysi darajaga tushadi</h2>
        <p className="lead">Yakuniy ball to&apos;rt darajadan biriga to&apos;g&apos;ri keladi. Darajani tanlang, ko&apos;rsatkich o&apos;sha oraliqqa buriladi.</p>
        <div className="levels" role="tablist" aria-label="Darajalar">
          {LEVELS.map((l, k) => (
            <button key={l.g} type="button" role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => pick(k)} onMouseEnter={() => pick(k)} onFocus={() => pick(k)}>
              <i style={{ background: GAUGE[k].c }} />
              <b>{l.g}</b>
              <span className="ln">{l.n}</span>
              <span className="lr">{l.r}</span>
            </button>
          ))}
        </div>
      </div>
      <figure className="gauge" aria-label={`100 ballik shkala. Namuna: ${v} ball, ${L.n}`}>
        <svg viewBox="0 0 300 180" aria-hidden="true">
          <path className="g-bg" d="M30 160A120 120 0 0 1 270 160" pathLength={100} />
          <path className="g-seg" style={{ stroke: GAUGE[3].c, strokeDasharray: "49 100" }} d="M30 160A120 120 0 0 1 270 160" pathLength={100} />
          <path className="g-seg" style={{ stroke: GAUGE[2].c, strokeDasharray: "0 50 19 100" }} d="M30 160A120 120 0 0 1 270 160" pathLength={100} />
          <path className="g-seg" style={{ stroke: GAUGE[1].c, strokeDasharray: "0 70 14 100" }} d="M30 160A120 120 0 0 1 270 160" pathLength={100} />
          <path className="g-seg" style={{ stroke: GAUGE[0].c, strokeDasharray: "0 85 15 100" }} d="M30 160A120 120 0 0 1 270 160" pathLength={100} />
          <g className="g-needle" style={{ transform: `rotate(${-90 + v * 1.8}deg)` }}>
            <path d="M150 160 145.5 155 150 52 154.5 155z" />
            <circle cx="150" cy="160" r="10" />
          </g>
          <text x="30" y="178">0</text><text x="150" y="28" textAnchor="middle">50</text><text x="270" y="178" textAnchor="end">100</text>
        </svg>
        <figcaption>
          <b className="g-num">{n}</b>
          <span className="g-code" style={{ color: GAUGE[i].c }}>{L.g === "—" ? "Mos emas" : `${L.g} · ${L.n}`}</span>
          <small>{L.d}</small>
        </figcaption>
      </figure>
    </div>
  );
}

/* ---------- Sertifikatni tekshirish ---------- */
export function CertCheck({ lang }: { lang: Lang }) {
  const r = useRouter();
  const [q, setQ] = useState("");
  const go = (e: FormEvent) => {
    e.preventDefault();
    r.push(`/${lang}/rating${q.trim() ? "?q=" + encodeURIComponent(q.trim()) : ""}`);
  };
  const ex = FRANCHISES.find((f) => f.g !== "—");
  return (
    <div className="hc-in">
      <div>
        <div className="kick">Sertifikatni tekshirish</div>
        <h2>Franshizaga pul tikishdan oldin tekshiring</h2>
        <p className="lead">Brend nomi yoki sertifikat raqamini kiriting. FSA reyestri darajani, ballni va amal qilish muddatini ko&apos;rsatadi.</p>
      </div>
      <form className="hc-form" role="search" onSubmit={go}>
        <label className="sr" htmlFor="cq">Brend nomi yoki sertifikat raqami</label>
        <input id="cq" value={q} onChange={(e) => setQ(e.target.value)} placeholder={`Brend nomi yoki ${ex?.no || "FSA-…"}`} autoComplete="off" spellCheck={false} />
        <button className="btn b1 arrow" type="submit">Tekshirish</button>
      </form>
    </div>
  );
}

/* ---------- Yuqori e'lon chizig'i ---------- */
export function Notice({ lang }: { lang: Lang }) {
  return (
    <Link className="notice" href={`/${lang}/research`}>
      <span className="w"><span className="dot" />Yangi: O&apos;zbekiston franshiza bozori — 2026 tadqiqoti <span className="ar">→</span></span>
    </Link>
  );
}

/* ---------- "Savol berish" yordamchisi ---------- */
type Msg = { b: boolean; t: string; l?: [string, string] };
const QA: { k: RegExp; a: string; l?: [string, string] }[] = [
  { k: /sotib|tekshir|investor|xavf/i, a: "Sotib olishdan oldin 3 narsani tekshiring: ishlayotgan nuqtalar soni va yoshi, raqamli P&L namunasi va shartnomadagi hudud hamda chiqish shartlari. Bepul onlayn test 2 daqiqada tavsiya beradi.", l: ["Bepul testni boshlash", "check"] },
  { k: /tayyor|biznesim|franchayzer|baholat/i, a: "Biznes franshizaga tayyor bo'lishi uchun kamida 1 yil ishlagan nuqta, yozma standartlar va tushunarli moliyaviy model kerak. FSA ekspertlari 10 mezon bo'yicha baholab, sertifikat beradi.", l: ["Baholash xizmati", "services"] },
  { k: /a.?zo|member|narx|qancha/i, a: "A'zolik franchayzerlar, investorlar va hamkorlar uchun ochiq. Tariflar va imkoniyatlar A'zolik sahifasida.", l: ["A'zolik shartlari", "membership"] },
  { k: /reyting|ball|daraja|mezon|standart/i, a: "Har bir franshiza 10 ochiq mezon bo'yicha 100 ballik shkalada baholanadi: A (85+), B (70+), C (50+). Mezonlar va og'irliklar to'liq ochiq.", l: ["Mezonlarni ko'rish", "standards"] },
];
const CHIPS = ["Franshiza sotib olishdan oldin nimani tekshiray?", "Biznesim franshizaga tayyormi?", "A'zolik qanday bo'ladi?"];

export function Assistant({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ b: true, t: "Salom! Franshiza, FSA standarti yoki a'zolik haqida so'rang." }]);
  const [q, setQ] = useState("");
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => { box.current?.scrollTo({ top: 1e6, behavior: "smooth" }); }, [msgs]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, []);
  const ask = (text: string) => {
    const s = text.trim();
    if (!s) return;
    const hit = QA.find((x) => x.k.test(s));
    setMsgs((m) => [...m, { b: false, t: s }]);
    setQ("");
    setTimeout(() => setMsgs((m) => [...m, hit ? { b: true, t: hit.a, l: hit.l } : { b: true, t: `Bu savolga mutaxassisimiz javob beradi. Telegramga yozing: ${CONTACT.telegram}`, l: ["Aloqa", "contact"] }]), 450);
  };
  return (
    <>
      <button type="button" className={`fab${open ? " on" : ""}`} aria-expanded={open} aria-controls="fsa-ai" onClick={() => setOpen((o) => !o)}>
        <i aria-hidden="true" /><span>{open ? "Yopish" : "Savol berish"}</span>
      </button>
      <div className={`panel${open ? " on" : ""}`} id="fsa-ai" role="dialog" aria-label="FSA yordamchisi" aria-hidden={!open}>
        <div className="ph2"><b><span className="tri2" />FSA yordamchisi</b><button type="button" onClick={() => setOpen(false)} aria-label="Yopish">×</button></div>
        <div className="msgs" ref={box} aria-live="polite">
          {msgs.map((m, k) => (
            <div key={k} className={`msg${m.b ? " bot" : ""}`}>
              {m.t}
              {m.l && <Link className="ml" href={`/${lang}/${m.l[1]}`} onClick={() => setOpen(false)}>{m.l[0]} →</Link>}
            </div>
          ))}
        </div>
        <div className="chips">{CHIPS.map((c) => <button key={c} type="button" onClick={() => ask(c)}>{c}</button>)}</div>
        <form className="ask" onSubmit={(e) => { e.preventDefault(); ask(q); }}>
          <label className="sr" htmlFor="aiq">Savolingiz</label>
          <input id="aiq" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Savolingiz…" autoComplete="off" tabIndex={open ? 0 : -1} />
          <button type="submit" aria-label="Yuborish" tabIndex={open ? 0 : -1}>→</button>
        </form>
      </div>
    </>
  );
}
