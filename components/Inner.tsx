"use client";
import Link from "next/link";
import { useState } from "react";
import { ApplyButton } from "@/components/Apply";
import { LeadForm } from "@/components/LeadForm";
import { PDF, TELEGRAM_LIVE, dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { useSeen } from "@/lib/seen";
import { loc, tx } from "@/lib/tx";
import "../app/fix23.css";
import { SHEETS } from "@/lib/sheets";

type V = React.CSSProperties & Record<`--${string}`, string | number>;

/* line icons that draw themselves (24x24) */
const IC: Record<string, string> = {
  cert: "M12 3a6 6 0 1 0 0 12 6 6 0 1 0 0-12M9.5 9l1.8 1.8L15 7.2M8.5 14l-2 7 3.5-1.6L12 22l2-2.6 3.5 1.6-2-7",
  audit: "M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h4M4 8v12",
  talk: "M4 5h12v9H9l-4 3v-3H4zM16 9h4v8h-1v3l-3-3h-5",
  search: "M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 1 0 0-13M15.5 15.5 21 21M8 10.5h5M10.5 8v5",
  learn: "M2 9l10-5 10 5-10 5zM6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6",
  store: "M4 9h16l-2-5H6zM5 9v11h14V9M9 20v-6h6v6",
  chart: "M4 20h16M6 20v-6M10 20V9M14 20v-8M18 20V5M5 11l5-4 4 3 5-5",
  hand: "M3 12l4-4 4 2 3-2 7 5-4 4-3-2-2 2-4-3-2 1zM11 10l3 3",
  phone: "M6 3h4l2 5-3 2a12 12 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 4 5a2 2 0 0 1 2-2",
  mail: "M3 6h18v12H3zM3 7l9 6 9-6",
  send: "M21 3 10 14M21 3l-7 18-4-7-7-4z",
  pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM12 6.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 1 0 0-5",
  clock: "M12 3a9 9 0 1 0 0 18 9 9 0 1 0 0-18M12 7v5l3 2",
};
function DIcon({ k, className = "" }: { k: string; className?: string }) {
  return <svg className={`ip-ic ${className}`} viewBox="0 0 24 24" aria-hidden="true"><path className="dr" pathLength={1} d={IC[k] ?? IC.cert} /></svg>;
}

/* ---------- hero illustrations ---------- */
function Orbit({ on, keys }: { on: boolean; keys: string[] }) {
  const R = 150, cx = 220, cy = 210;
  const pts = keys.map((_, i) => { const a = (-90 + i * (360 / keys.length)) * (Math.PI / 180); return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
  return (
    <svg className={`ip-orb${on ? " on" : ""}`} viewBox="0 0 440 420" aria-hidden="true">
      <circle className="dr o-ring" pathLength={1} cx={cx} cy={cy} r={R} />
      <circle className="o-ring2" cx={cx} cy={cy} r={R - 46} />
      {pts.map(([x, y], i) => <path key={i} className="dr o-ln" pathLength={1} d={`M${cx} ${cy}L${x} ${y}`} style={{ "--d": i } as V} />)}
      <g className="o-core"><circle cx={cx} cy={cy} r="58" /><text x={cx} y={cy - 2} textAnchor="middle">FSA</text><text className="s" x={cx} y={cy + 20} textAnchor="middle">STANDART</text></g>
      {pts.map(([x, y], i) => (
        <g key={keys[i]} className="o-sat" style={{ "--d": i, transformOrigin: `${x}px ${y}px` } as V}>
          <circle cx={x} cy={y} r="34" />
          <g transform={`translate(${x - 15} ${y - 15}) scale(1.25)`}><path className="dr" pathLength={1} d={IC[keys[i]]} /></g>
        </g>
      ))}
    </svg>
  );
}

function Plane({ on }: { on: boolean }) {
  return (
    <svg className={`ip-pl${on ? " on" : ""}`} viewBox="0 0 440 360" aria-hidden="true">
      <path className="dr p-trail" pathLength={1} d="M40 300C120 300 120 200 200 210S300 290 330 200 300 90 360 70" />
      <g className="p-pin"><path d="M70 300s-34-30-34-58a34 34 0 0 1 68 0c0 28-34 58-34 58z" /><circle cx="70" cy="242" r="12" /></g>
      <g className="p-plane" transform="translate(350 40) rotate(18)"><path d="M0 30 70 0 46 64 34 40z" /><path className="p-f" d="M34 40 70 0" /></g>
      <g className="p-card"><rect x="230" y="232" width="170" height="86" rx="16" /><rect className="l" x="250" y="254" width="94" height="9" rx="4.5" /><rect className="l2" x="250" y="272" width="128" height="7" rx="3.5" /><rect className="l2" x="250" y="287" width="80" height="7" rx="3.5" /><circle className="ok" cx="378" cy="258" r="9" /></g>
    </svg>
  );
}

function CheckArt({ on }: { on: boolean }) {
  const rows = [0, 1, 2, 3, 4];
  return (
    <svg className={`ip-ck${on ? " on" : ""}`} viewBox="0 0 440 380" aria-hidden="true">
      <rect className="dr c-sheet" pathLength={1} x="70" y="30" width="250" height="320" rx="22" />
      <rect className="c-clip" x="150" y="16" width="90" height="30" rx="10" />
      {rows.map((i) => (
        <g key={i} style={{ "--d": i } as V}>
          <rect className="c-box" x="100" y={86 + i * 50} width="26" height="26" rx="8" />
          <path className="dr c-tick" pathLength={1} d={`M106 ${100 + i * 50}l5 5 10-11`} />
          <rect className="c-line" x="142" y={92 + i * 50} width={[130, 104, 140, 92, 118][i]} height="10" rx="5" />
        </g>
      ))}
      <g className="c-mag"><circle cx="318" cy="262" r="52" /><path d="M355 299 400 344" /></g>
    </svg>
  );
}

/* ================= SERVICES ================= */
export function ServicesPage({ lang }: { lang: Lang }) {
  const S = dl(lang).SERVICES;
  const [hRef, hOn] = useSeen<HTMLDivElement>();
  const [lRef, lOn] = useSeen<HTMLDivElement>();
  const [pRef, pOn] = useSeen<HTMLDivElement>();
  const forF = ["cert", "edu"], forI = ["verify", "list", "edu"];
  const name = (id: string) => S.find((s) => s.id === id)?.t ?? id;
  return (
    <>
      <section className="cx ip-hero">
        <div className="w ip-hg" ref={hRef}>
          <div className="ip-hin">
            <div className="kick">{t(lang, "services")}</div>
            <h1>{tx(lang, "Baholashdan")} <em>{tx(lang, "sertifikatgacha.")}</em></h1>
            <p className="ip-lead">{tx(lang, "FSA baholaydi, oʻlchaydi va eʼlon qiladi. Maslahat bermaydi va franshiza sotmaydi.")}</p>
            <div className="ip-btns">
              <a className="pill pw" href="#xizmatlar">{tx(lang, "Xizmatni tanlash")}<span aria-hidden="true">↓</span></a>
              <Link className="pill pg" href={`/${lang}/independence`}>{tx(lang, "Devor qoidalari")}</Link>
            </div>
          </div>
          <div className="ip-art"><Orbit on={hOn} keys={S.map((s) => s.icon)} /></div>
        </div>
      </section>

      <section className="ip-sec">
        <div className="w">
          <div className="ip-hd"><div className="kick">{tx(lang, "Siz kimsiz?")}</div><h2>{tx(lang, "Sizga qaysi xizmat kerak")}</h2></div>
          <div className={`ip-paths${pOn ? " on" : ""}`} ref={pRef}>
            {[[tx(lang, "Men franchayzorman"), tx(lang, "Brendimni franshiza qilmoqchiman yoki sifatini isbotlamoqchiman."), "store", forF], [tx(lang, "Men franchayziman"), tx(lang, "Franshiza sotib olmoqchiman va xavflarni oldindan bilmoqchiman."), "chart", forI]].map(([h, p, ic, ids], i) => (
              <div key={h as string} className={`ip-path${i ? " dk" : ""}`} style={{ "--d": i } as V}>
                <DIcon k={ic as string} className="big" />
                <h3>{h as string}</h3><p>{p as string}</p>
                <div className="ip-tags">{(ids as string[]).map((id) => <a key={id} href={`#${id}`}>{name(id)} <span aria-hidden="true">→</span></a>)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-sec ip-soft" id="xizmatlar">
        <div className="w">
          <div className="ip-hd"><div className="kick">{tx(lang, "Xizmatlar")}</div><h2>{tx(lang, "4 ta xizmat — bitta standart")}</h2></div>
          <div className={`ip-svcs${lOn ? " on" : ""}`} ref={lRef}>
            {S.map((s, i) => (
              <article key={s.id} id={s.id} className={`ip-svc${i === 0 ? " top" : ""}`} style={{ "--d": i } as V}>
                <div className="ip-sn"><b>{String(i + 1).padStart(2, "0")}</b><DIcon k={s.icon} /></div>
                <div className="ip-sb">
                  {i === 0 && <span className="ip-pop">{tx(lang, "Asosiy xizmat")}</span>}
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  <dl>
                    <div><dt>{tx(lang, "Kimga")}</dt><dd>{s.who}</dd></div>
                    <div><dt>{tx(lang, "Natija")}</dt><dd>{s.res}</dd></div>
                  </dl>
                </div>
                <div className="ip-sa">
                  <span className="ip-time"><DIcon k="clock" />{s.time}</span>
                  {s.act === "apply" ? <ApplyButton className="pill pd" source={`Xizmat: ${s.t}`} sheet={SHEETS.servicesOrder} title={s.t}>{t(lang, "apply")}<span aria-hidden="true">→</span></ApplyButton>
                    : s.act === "verify" ? <Link className="pill pd" href={`/${lang}/verify`}>{tx(lang, "Reyestrni ochish")}<span aria-hidden="true">→</span></Link>
                    : <><a className="pill pd" href={PDF.list(lang)} download>{t(lang, "dlPdf")}<span aria-hidden="true">↓</span></a><Link className="ip-sl2" href={`/${lang}/rating`}>{tx(lang, "Reytingni koʻrish")} →</Link></>}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-sec ip-cta">
        <div className="w ip-cg">
          <div><h2>{tx(lang, "Baholash jarayoni haqida savolingiz bormi?")}</h2><p>{tx(lang, "Bosqichlar, muddat va hujjatlar boʻyicha 1 ish kunida javob beramiz.")}</p></div>
          <div className="ip-cb">
            <ApplyButton className="pill pd" source={tx(lang, "Xizmatlar — savol")} sheet={SHEETS.servicesConsult} title={tx(lang, "Savol yuborish")}>{tx(lang, "Savol yuborish")}<span aria-hidden="true">→</span></ApplyButton>
            <Link className="pill pw" href={`/${lang}/standards`}>{tx(lang, "Standartni oʻqish")}</Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ================= MEMBERSHIP ================= */
const TIERS: [string, string, string[], boolean, string][] = [
  ["Franchayzor", "Franshiza berayotgan brendlar", ["Standart boʻyicha seminarlar", "Standartni rivojlantirishda ishtirok", "Yopiq tadbirlar va tadqiqot"], false, "store"],
  ["Franchayzi", "Franshiza sotib olmoqchi boʻlganlar", ["Oshkoralik hujjatini tushuntirish seminari", "Franchayzi huquqlari boʻyicha seminarlar", "Tekshiruv chek-listi bilan ishlash mashgʻuloti", "Tadqiqotning toʻliq maʼlumotlari"], true, "chart"],
];

export function MembershipPage({ lang }: { lang: Lang }) {
  const [hRef, hOn] = useSeen<HTMLDivElement>();
  const [tRef, tOn] = useSeen<HTMLDivElement>();
  const [sRef, sOn] = useSeen<HTMLDivElement>();
  const steps: [string, string][] = [
    [tx(lang, "Ariza"), tx(lang, "Saytdagi formani toʻldirasiz.")],
    [tx(lang, "Suhbat"), tx(lang, "Menejer 1 ish kunida bogʻlanadi va hujjatlarni soʻraydi.")],
    [tx(lang, "Koʻrib chiqish"), tx(lang, "Kengash arizani 5 ish kunida koʻrib chiqadi.")],
    [tx(lang, "Aʼzolik"), tx(lang, "Shartnoma, aʼzolik guvohnomasi va reyestrga kiritish.")],
  ];
  return (
    <>
      <section className="cx ip-hero">
        <div className="w ip-hg" ref={hRef}>
          <div className="ip-hin">
            <div className="kick">{t(lang, "membership")}</div>
            <h1>{tx(lang, "Franshiza bozorini")} <em>{tx(lang, "birga quramiz.")}</em></h1>
            <p className="ip-lead">{tx(lang, "FSA aʼzolari standartni birga rivojlantiradi, tadqiqotlarga birinchi boʻlib ega boʻladi va hamjamiyatdan foydalanadi.")}</p>
            <div className="ip-btns">
              <a className="pill pw" href="#form">{tx(lang, "Aʼzo boʻlish")}<span aria-hidden="true">↓</span></a>
              <a className="pill pg" href="#tariflar">{tx(lang, "Aʼzolik turlari")}</a>
            </div>
          </div>
          <div className={`ip-art ip-tri${hOn ? " on" : ""}`}>
            {loc(lang, TIERS).map(([h, , , pop, ic], i) => (
              <div key={h} className={`ip-mc${pop ? " pop" : ""}`} style={{ "--d": i } as V}>
                <DIcon k={ic} /><b>{h}</b>{" "}<span>FSA · 2026</span><i>№ 00{i + 1}</i>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-sec" id="tariflar">
        <div className="w">
          <div className="ip-hd"><div className="kick">{tx(lang, "Aʼzolik turlari")}</div><h2>{tx(lang, "Siz uchun mos aʼzolik")}</h2></div>
          <div className={`ip-tiers${tOn ? " on" : ""}`} ref={tRef}>
            {loc(lang, TIERS).map(([h, p, l, pop, ic], i) => (
              <div key={h} className={`ip-tier${pop ? " pop" : ""}`} style={{ "--d": i } as V}>
                {pop && <span className="ip-pop">{tx(lang, "Ommabop")}</span>}
                <DIcon k={ic} className="big" />
                <h3>{h}</h3><p>{p}</p>
                <ul>{l.map((x) => <li key={x}>{x}</li>)}</ul>
                <a className={`pill ${pop ? "pw" : "pd"}`} href="#form">{t(lang, "apply")}<span aria-hidden="true">→</span></a>
              </div>
            ))}
          </div>
          <p className="ip-ind"><b>{tx(lang, "Aʼzolik bahoga taʼsir qilmaydi.")}</b> {tx(lang, "Baholash alohida oʻtadi va uni mustaqil baholovchilar bajaradi.")} <Link href={`/${lang}/independence`}>{tx(lang, "Devor qoidalari")} →</Link></p>
        </div>
      </section>

      <section className="ip-sec ip-soft">
        <div className="w">
          <div className="ip-hd"><div className="kick">{tx(lang, "Jarayon")}</div><h2>{tx(lang, "Qabul qilish bosqichlari")}</h2></div>
          <div className={`ip-steps${sOn ? " on" : ""}`} ref={sRef}>
            <svg className="ip-sl" viewBox="0 0 1000 4" preserveAspectRatio="none" aria-hidden="true"><path className="dr" pathLength={1} d="M0 2H1000" /></svg>
            {steps.map(([h, p], i) => (
              <div key={h} className="ip-st" style={{ "--d": i } as V}>
                <div className="ip-si"><DIcon k={["audit", "talk", "search", "cert"][i]} /><em>{i + 1}</em></div>
                <h3>{h}</h3><p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ip-sec" id="form">
        <div className="w ip-fw">
          <div>
            <div className="kick">{t(lang, "apply")}</div>
            <h2>{tx(lang, "Aʼzolik uchun ariza")}</h2>
            <p className="ip-p">{tx(lang, "Ariza aʼzolik boʻlimi pochtasiga darhol yetadi:")} <a className="ip-mail" href={`mailto:${dl(lang).CONTACT.members}`}>{dl(lang).CONTACT.members}</a></p>
            <ul className="ip-ok"><li>{tx(lang, "Menejer 1 ish kunida bogʻlanadi va hujjatlarni soʻraydi.")}</li><li>{tx(lang, "Kengash arizani 5 ish kunida koʻrib chiqadi.")}</li></ul>
          </div>
          <div className="ip-fbox"><LeadForm lang={lang} source={tx(lang, "Aʼzolik")} sheet={SHEETS.membership} variant="membership" /></div>
        </div>
      </section>
    </>
  );
}

/* ================= CONTACT ================= */
export function ContactPage({ lang }: { lang: Lang }) {
  const C = dl(lang).CONTACT;
  const [hRef, hOn] = useSeen<HTMLDivElement>();
  const [cRef, cOn] = useSeen<HTMLDivElement>();
  const [copied, setCopied] = useState("");
  const copy = (v: string) => { navigator.clipboard?.writeText(v).then(() => { setCopied(v); setTimeout(() => setCopied(""), 1600); }).catch(() => {}); };
  const addr = t(lang, "addr");
  const tiles: [string, string, string, string | null][] = [
    ["phone", tx(lang, "Telefon"), C.phone, C.phoneHref],
    ["send", "Telegram", C.telegram, C.telegramHref],
    ["mail", "Email", C.email, `mailto:${C.email}`],
    ["pin", tx(lang, "Manzil"), addr, C.mapHref],
  ].filter((x) => TELEGRAM_LIVE || x[0] !== "send") as [string, string, string, string | null][];
  const [lat, lon] = C.geo;
  return (
    <>
      <section className="cx ip-hero ip-hs">
        <div className="w ip-hg" ref={hRef}>
          <div className="ip-hin">
            <div className="kick">{t(lang, "contact")}</div>
            <h1>{tx(lang, "Savolingiz bormi?")} <em>{tx(lang, "Yozing.")}</em></h1>
            <p className="ip-lead">{tx(lang, TELEGRAM_LIVE ? "Savolingiz boʻlsa — qoʻngʻiroq qiling, Telegramga yozing yoki formani toʻldiring." : "Savolingiz boʻlsa — qoʻngʻiroq qiling, email yozing yoki formani toʻldiring.")}</p>
            <div className="ip-btns">
              {TELEGRAM_LIVE && <a className="pill pw" href={C.telegramHref} target="_blank" rel="noopener noreferrer">{tx(lang, "Telegramga yozish")}<span aria-hidden="true">↗</span></a>}
              <a className={TELEGRAM_LIVE ? "pill pg" : "pill pw"} href={C.instagramHref} target="_blank" rel="noopener noreferrer">Instagram<span aria-hidden="true">↗</span></a>
              <a className="pill pg" href="#form">{tx(lang, "Murojaat yuborish")}</a>
            </div>
          </div>
          <div className="ip-art"><Plane on={hOn} /></div>
        </div>
      </section>

      <section className="ip-sec">
        <div className="w">
          <div className={`ip-tiles ip-t${tiles.length}${cOn ? " on" : ""}`} ref={cRef}>
            {tiles.map(([ic, h, v, href], i) => (
              <div key={ic} className="ip-tile" style={{ "--d": i } as V}>
                <DIcon k={ic} className="big" />
                <small>{h}</small>
                {href ? <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">{v}</a> : <b>{v}</b>}
                <button type="button" className="ip-copy" onClick={() => copy(v)}>{copied === v ? tx(lang, "Nusxa olindi") : tx(lang, "Nusxa olish")}</button>
              </div>
            ))}
          </div>
          <div className="ip-mapw">
            <div className="ip-map">
              <div className="ip-mfb" aria-hidden="true"><svg viewBox="0 0 600 360" preserveAspectRatio="xMidYMid slice"><path d="M-20 250C120 230 180 120 330 140S520 60 640 90M60 -20 140 380M300 -20 260 380M470 -20 520 380M-20 60H640M-20 320C200 300 420 330 640 300" /></svg><span className="ip-mpin" /><b>{addr}</b></div>
              <iframe title={tx(lang, "Xarita")} src={`https://yandex.uz/map-widget/v1/?ll=${lon}%2C${lat}&z=17&pt=${lon}%2C${lat}%2Cpm2rdm`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            </div>
            <div className="ip-mi">
              <DIcon k="clock" className="big on" />
              <small>{tx(lang, "Ish vaqti")}</small>{" "}<b>{C.hours}</b>
              <p>{tx(lang, "1 ish kunida javob beramiz.")}</p>
              <div className="ip-mb">
                <a className="pill pd" href={C.mapHref} target="_blank" rel="noopener noreferrer">{tx(lang, "Yandex Kartalar")}</a>
                <a className="pill pl" href={`https://maps.google.com/?q=${lat},${lon}`} target="_blank" rel="noopener noreferrer">Google Maps</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ip-sec ip-soft" id="form">
        <div className="w ip-fw">
          <div>
            <div className="kick">{t(lang, "apply")}</div>
            <h2>{tx(lang, "Murojaat yuborish")}</h2>
            <p className="ip-p">{tx(lang, "1 ish kunida javob beramiz.")}</p>
            <ul className="ip-ok"><li>{tx(lang, "Ariza pochtamizga darhol yetadi:")} <a className="ip-mail" href={`mailto:${C.email}`}>{C.email}</a></li></ul>
          </div>
          <div className="ip-fbox"><LeadForm lang={lang} source={tx(lang, "Aloqa")} sheet={SHEETS.contact} /></div>
        </div>
      </section>
    </>
  );
}

/* ================= CHECK: side panel next to the quiz ================= */
export function CheckSide({ lang }: { lang: Lang }) {
  const CRIT = dl(lang).CRIT;
  const [ref, on] = useSeen<HTMLDivElement>();
  return (
    <aside className={`ip-qa${on ? " on" : ""}`} ref={ref}>
      <div className="kick">{tx(lang, "Test nimani tekshiradi")}</div>
      <h3>{tx(lang, "FSA standartining 10 mezoni")}</h3>
      <ol>{CRIT.map((c, i) => <li key={c.t} style={{ "--d": i, "--w": c.w / 15 } as V}><span>{c.t}</span><i><u /></i>{" "}<b>{c.w}</b></li>)}</ol>
      <Link className="ip-ql" href={`/${lang}/standards#mezonlar`}>{tx(lang, "Mezonlarni koʻrish")} →</Link>
    </aside>
  );
}

/* ================= CHECK (hero only) ================= */
export function CheckHero({ lang }: { lang: Lang }) {
  const [hRef, hOn] = useSeen<HTMLDivElement>();
  return (
    <section className="cx ip-hero ip-hs">
      <div className="w ip-hg" ref={hRef}>
        <div className="ip-hin">
          <div className="kick">{t(lang, "check")}</div>
          <h1>{tx(lang, "Sotib olishdan oldin")} <em>{tx(lang, "tekshiring.")}</em></h1>
          <p className="ip-lead">{tx(lang, "10 ta savolga javob bering va tanlagan franshizangiz FSA mezonlariga qanchalik mos ekanini bilib oling. 3 daqiqa, bepul.")}</p>
          <div className="ip-kp"><div><b>10</b>{" "}<span>{tx(lang, "savol")}</span></div><div><b>3</b>{" "}<span>{tx(lang, "daqiqa")}</span></div><div><b>0</b>{" "}<span>{tx(lang, "soʻm, bepul")}</span></div></div>
          <div className="ip-btns"><a className="pill pw" href="#test">{tx(lang, "Testni boshlash")}<span aria-hidden="true">↓</span></a><a className="pill pg" href="#roi">{tx(lang, "Franchayzi kalkulyatori")}</a></div>
        </div>
        <div className="ip-art"><CheckArt on={hOn} /></div>
      </div>
    </section>
  );
}
