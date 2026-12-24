"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { TELEGRAM_LIVE, dl } from "@/lib/data";
import type { Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import "../app/fix20.css";

/* ---------- Ball shkalasi (spidometr) ---------- */
const GAUGE = [
  { v: 93, c: "#FF5200" },
  { v: 77, c: "#333DEC" },
  { v: 60, c: "#FFC627" },
  { v: 30, c: "#C8321E" },
];

export function Gauge({ lang }: { lang: Lang }) {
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
  const L = dl(lang).LEVELS[i];
  return (
    <div className="gauge-wrap">
      <div>
        <div className="kick">{tx(lang, "Natija")}</div>
        <h2>{tx(lang, "Ball qaysi darajaga tushadi")}</h2>
        <p className="lead">{tx(lang, "Yakuniy ball toʻrt darajadan biriga toʻgʻri keladi. Darajani tanlang, koʻrsatkich oʻsha oraliqqa buriladi.")}</p>
        <div className="levels" role="tablist" aria-label={tx(lang, "Darajalar")}>
          {dl(lang).LEVELS.map((l, k) => (
            <button key={l.g} type="button" role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => pick(k)} onMouseEnter={() => pick(k)} onFocus={() => pick(k)}>
              <i style={{ background: GAUGE[k].c }} />
              <b>{l.g}</b>
              <span className="ln">{l.n}</span>
              <span className="lr">{l.r}</span>
            </button>
          ))}
        </div>
      </div>
      <figure className="gauge" aria-label={`${tx(lang, "100 ballik shkala. Namuna:")} ${v} / 100, ${L.n}`}>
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
          <span className="g-code" style={{ color: GAUGE[i].c }}>{L.g === "—" ? tx(lang, "Mos emas") : `${L.g} · ${L.n}`}</span>
          <small>{L.d}</small>
        </figcaption>
      </figure>
    </div>
  );
}

/* ---------- Sertifikatni tekshirish: live registry lookup ---------- */
export function CertCheck({ lang }: { lang: Lang }) {
  const r = useRouter();
  const [q, setQ] = useState("");
  const all = dl(lang).FRANCHISES;
  const ex = all.find((f) => f.gk === "A") ?? all[0]; // undefined while the registry is empty
  const k = q.trim().toLowerCase();
  const hit = k ? all.find((f) => f.no.toLowerCase() === k || f.n.toLowerCase().includes(k) || f.no.toLowerCase().includes(k)) : undefined;
  const f = k ? hit : ex;
  const go = (e: FormEvent) => {
    e.preventDefault();
    if (hit) r.push(`/${lang}/rating/${hit.id}`);
  };
  const tries = [all[0]?.n, all.find((x) => x.gk === "X")?.n, ex?.no].filter(Boolean) as string[];
  const ok = f && f.gk !== "X";
  return (
    <div className="hc-in">
      <div className="hc-l">
        <div className="kick">{tx(lang, "Sertifikatni tekshirish")}</div>
        <h2>{tx(lang, "Franshizaga pul tikishdan oldin tekshiring")}</h2>
        <p className="lead">{tx(lang, "Brend nomi yoki sertifikat raqamini kiriting. FSA reyestri darajani, ballni va amal qilish muddatini koʻrsatadi.")}</p>
        <form className="hc-form" role="search" onSubmit={go}>
          <label className="sr" htmlFor="cq">{tx(lang, "Brend nomi yoki sertifikat raqami")}</label>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></svg>
          <input id="cq" value={q} onChange={(e) => setQ(e.target.value)} placeholder={ex ? `${tx(lang, "Brend yoki")} ${ex.no}` : tx(lang, "Brend nomi yoki sertifikat raqami")} autoComplete="off" spellCheck={false} />
          <button className="btn b1 arrow" type="submit">{tx(lang, "Tekshirish")}</button>
        </form>
        {tries.length > 0 && (
          <div className="hc-try">
            <span>{tx(lang, "Sinab koʻring:")}</span>
            {tries.map((t) => <button key={t} type="button" onClick={() => setQ(t)}>{t}</button>)}
          </div>
        )}
        <p className="hc-mail">{tx(lang, "Sertifikat boʻyicha savollar:")} <a href={`mailto:${dl(lang).CONTACT.cert}`}>{dl(lang).CONTACT.cert}</a></p>
      </div>
      <div className="hc-r" aria-live="polite">
        {f ? (
          <Link href={`/${lang}/rating/${f.id}`} className={`hc-card${ok ? "" : " bad"}`}>
            <div className="hc-top">
              <span className="hc-lbl">{k ? tx(lang, "FSA reyestri") : tx(lang, "Namuna natija")}</span>
              <span className={`hc-st${ok ? "" : " no"}`}>{ok ? tx(lang, "✓ Sertifikat amal qiladi") : tx(lang, "Sertifikat berilmagan")}</span>
            </div>
            <div className="hc-id">
              <span className="hc-logo">{f.ini}</span>
              <div><b>{f.n}</b><small>{f.s} · {f.c}</small></div>
              <span className={`hc-g g${f.gk}`}>{f.gk === "X" ? "—" : f.g.replace("MOS-", "")}</span>
            </div>
            <dl className="hc-dl">
              <div><dt>{tx(lang, "Ball")}</dt><dd>{f.sc}<small>/100</small></dd></div>
              <div><dt>{tx(lang, "Sertifikat")}</dt><dd>{ok ? f.no : "—"}</dd></div>
              <div><dt>{tx(lang, "Amal qiladi")}</dt><dd>{ok ? f.v : "—"}</dd></div>
            </dl>
            <span className="hc-more">{tx(lang, "Brend sahifasini ochish →")}</span>
          </Link>
        ) : !k ? (
          <div className="hc-card none">
            <div className="hc-top"><span className="hc-lbl">{tx(lang, "FSA reyestri")}</span><span className="hc-st">{tx(lang, "Ochiq reyestr")}</span></div>
            <b className="hc-nf">{tx(lang, "Sertifikat olgan brendlar shu yerda eʼlon qilinadi")}</b>
            <p>{tx(lang, "Brend reyestrda topilmasa, demak u FSA mustaqil baholashidan oʻtmagan. Pul tikishdan oldin 2 daqiqalik bepul testdan oʻting.")}</p>
            <Link className="btn b1 arrow" href={`/${lang}/check`}>{tx(lang, "Bepul testni boshlash")}</Link>
          </div>
        ) : (
          <div className="hc-card none">
            <div className="hc-top"><span className="hc-lbl">{tx(lang, "FSA reyestri")}</span><span className="hc-st no">{tx(lang, "Topilmadi")}</span></div>
            <b className="hc-nf">{tx(lang, "Bu brend FSA reyestrida yoʻq")}</b>
            <p>{tx(lang, "Demak, u mustaqil baholashdan oʻtmagan. Pul tikishdan oldin 2 daqiqalik bepul testdan oʻting.")}</p>
            <Link className="btn b1 arrow" href={`/${lang}/check`}>{tx(lang, "Bepul testni boshlash")}</Link>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------- Yuqori e'lon chizig'i ---------- */
export function Notice({ lang }: { lang: Lang }) {
  return (
    <Link className="notice" href={`/${lang}/research`}>
      <span className="w"><span className="dot" />{tx(lang, "Yangi: Oʻzbekiston franshiza bozori — 2026 tadqiqoti")} <span className="ar">→</span></span>
    </Link>
  );
}

/* ---------- "Savol berish" yordamchisi ---------- */
type Msg = { b: boolean; t: string; l?: [string, string] };
const QA: { k: RegExp; a: string; l?: [string, string] }[] = [
  { k: /sotib|tekshir|tekshir|investor|xavf|купи|покуп|провер|риск|buy|check|risk/i, a: "Sotib olishdan oldin 3 narsani tekshiring: ishlayotgan nuqtalar soni va yoshi, raqamli P&L namunasi va shartnomadagi hudud hamda chiqish shartlari. Bepul onlayn test 2 daqiqada tavsiya beradi.", l: ["Bepul testni boshlash", "check"] },
  { k: /tayyor|biznesim|franchayzer|franchayzer|baholat|готов|бизнес|оцен|ready|my business|assess/i, a: "Biznes franshizaga tayyor boʻlishi uchun kamida 1 yil ishlagan nuqta, yozma standartlar va tushunarli moliyaviy model kerak. FSA ekspertlari 10 mezon boʻyicha baholab, sertifikat beradi.", l: ["Baholash xizmati", "services"] },
  { k: /a.?zo|member|narx|qancha|qancha|член|цен|стоим|price|cost/i, a: "Aʼzolik franchayzorlar va franchayzilar uchun ochiq. Aʼzolik turlari va imkoniyatlar Aʼzolik sahifasida.", l: ["Aʼzolik shartlari", "membership"] },
  { k: /reyting|ball|daraja|mezon|standart|рейтинг|балл|уров|критер|стандарт|rating|score|grade|criteri/i, a: "Har bir franshiza 10 ochiq mezon boʻyicha 100 ballik shkalada baholanadi: A (85+), B (70+), C (50+). Mezonlar va ogʻirliklar toʻliq ochiq.", l: ["Mezonlarni koʻrish", "standards"] },
];
const CHIPS = ["Franshiza sotib olishdan oldin nimani tekshiray?", "Biznesim franshizaga tayyormi?", "Aʼzolik qanday boʻladi?"];

/* Quloqchinli operator belgisi (yordamchi avatari) */
function HelpMark() {
  return (
    <svg className="hm" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path className="hm-band" pathLength={1} d="M9 26v-2.5C9 15 15.7 8.5 24 8.5S39 15 39 23.5V26" />
      <rect className="hm-cup hm-l" x="5.5" y="21.5" width="7.4" height="12.5" rx="3.3" />
      <rect className="hm-cup hm-r" x="35.1" y="21.5" width="7.4" height="12.5" rx="3.3" />
      <path className="hm-boom" pathLength={1} d="M38.8 34v.6c0 3.9-3.1 7-7 7h-3.6" />
      <rect className="hm-mic" x="22.6" y="39.3" width="6.4" height="4.6" rx="2.3" />
      <path className="hm-bub" d="M24 15.5a9.5 9.5 0 1 1-4.6 17.8l-4.4 1.4 1.4-4.1A9.5 9.5 0 0 1 24 15.5z" />
      <circle className="hm-d" cx="19.8" cy="25" r="1.75" />
      <circle className="hm-d" cx="24" cy="25" r="1.75" />
      <circle className="hm-d" cx="28.2" cy="25" r="1.75" />
    </svg>
  );
}

export function Assistant({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([{ b: true, t: tx(lang, "Salom! Franshiza, FSA standarti yoki aʼzolik haqida soʻrang.") }]);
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
    setTimeout(() => setMsgs((m) => [...m, hit ? { b: true, t: tx(lang, hit.a), l: hit.l && [tx(lang, hit.l[0]), hit.l[1]] } : { b: true, t: (TELEGRAM_LIVE ? `${tx(lang, "Bu savolga mutaxassisimiz javob beradi. Telegramga yozing:")} ${dl(lang).CONTACT.telegram}` : `${tx(lang, "Bu savolga mutaxassisimiz javob beradi. Qoʻngʻiroq qiling:")} ${dl(lang).CONTACT.phone}`), l: [tx(lang, "Aloqa"), "contact"] }]), 450);
  };
  return (
    <>
      <button type="button" className={`fab${open ? " on" : ""}`} data-hint={tx(lang, "Savolingiz bormi? Darhol javob beramiz")} aria-expanded={open} aria-controls="fsa-ai" onClick={() => setOpen((o) => !o)}>
        <i className="sup" aria-hidden="true"><HelpMark /></i><span>{open ? tx(lang, "Yopish") : tx(lang, "Savol berish")}</span>
      </button>
      <div className={`panel${open ? " on" : ""}`} id="fsa-ai" role="dialog" aria-label={tx(lang, "FSA yordamchisi")} aria-hidden={!open}>
        <div className="ph2"><b><span className="tri2 sup"><HelpMark /></span>{tx(lang, "FSA yordamchisi")}</b><button type="button" onClick={() => setOpen(false)} aria-label={tx(lang, "Yopish")}>×</button></div>
        <div className="msgs" ref={box} aria-live="polite">
          {msgs.map((m, k) => (
            <div key={k} className={`msg${m.b ? " bot" : ""}`}>
              {m.t}
              {m.l && <Link className="ml" href={`/${lang}/${m.l[1]}`} onClick={() => setOpen(false)}>{m.l[0]} →</Link>}
            </div>
          ))}
        </div>
        <div className="chips">{CHIPS.map((c0) => { const c = tx(lang, c0); return <button key={c0} type="button" onClick={() => ask(c)}>{c}</button>; })}</div>
        <form className="ask" onSubmit={(e) => { e.preventDefault(); ask(q); }}>
          <label className="sr" htmlFor="aiq">{tx(lang, "Savolingiz")}</label>
          <input id="aiq" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx(lang, "Savolingiz…")} autoComplete="off" tabIndex={open ? 0 : -1} />
          <button type="submit" aria-label={tx(lang, "Yuborish")} tabIndex={open ? 0 : -1}>→</button>
        </form>
      </div>
    </>
  );
}
