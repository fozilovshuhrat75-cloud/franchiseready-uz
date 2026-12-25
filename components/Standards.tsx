"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ApplyButton } from "@/components/Apply";
import { Logo } from "@/components/Logo";
import { PDF, certified, dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { LevelScale } from "@/components/ui";
import { tx, unit } from "@/lib/tx";
import "../app/fix21.css";
import { useSeen } from "@/lib/seen";
import { SHEETS } from "@/lib/sheets";


type V = React.CSSProperties & Record<`--${string}`, string | number>;

/* ---------- hero: oʻzi chiziladigan baholash varaqasi ---------- */
function HeroSheet({ on, total }: { on: boolean; total: string }) {
  const rows = [0.92, 0.86, 1, 0.9, 0.78, 0.96];
  const lw = [86, 70, 96, 64, 80, 74];
  return (
    <svg className={`st-ill${on ? " on" : ""}`} viewBox="0 0 440 470" role="img" aria-label="FSA Franchise Score Report">
      <rect className="st-sh2" x="92" y="44" width="300" height="384" rx="22" transform="rotate(6 242 236)" />
      <rect className="st-sh" x="56" y="36" width="304" height="392" rx="22" pathLength={1} />
      <circle className="st-lg" cx="94" cy="80" r="13" />
      <text className="st-t1" x="118" y="76">FSA.UZ</text>
      <text className="st-t2" x="118" y="94">Franchise Score Report</text>
      <path className="st-ln dr" d="M82 116H334" pathLength={1} />
      {rows.map((p, i) => {
        const y = 146 + i * 34;
        return (
          <g key={i} style={{ "--d": i } as V}>
            <rect className="st-lb" x="82" y={y - 5} width={lw[i]} height="9" rx="4.5" />
            <rect className="st-tr" x="196" y={y - 4} width="104" height="7" rx="3.5" />
            <rect className="st-fl" x="196" y={y - 4} width={104 * p} height="7" rx="3.5" />
            <path className="st-ck dr" d={`M314 ${y} l5 5 10-11`} pathLength={1} />
          </g>
        );
      })}
      <path className="st-ln dr st-ln2" d="M82 356H334" pathLength={1} />
      <text className="st-t3" x="82" y="386">{total}</text>
      <path className="st-sig dr" d="M84 410c8-12 15-13 15-3s-3 12 4 6 9-14 14-8-2 9 5 6 10-9 15-4 4 6 12 2 10-4 16-1" pathLength={1} />
      <circle className="st-rt" cx="300" cy="392" r="27" />
      <circle className="st-rp" cx="300" cy="392" r="27" pathLength={1} transform="rotate(-90 300 392)" />
      <text className="st-t4" x="300" y="400" textAnchor="middle">91</text>
      <g className="st-seal">
        <circle cx="384" cy="318" r="44" className="st-s1" />
        <circle cx="384" cy="318" r="36" className="st-s2" />
        <text x="384" y="334" textAnchor="middle" className="st-s3">F3</text>
        <text x="384" y="296" textAnchor="middle" className="st-s4">MOS-F · 2026</text>
      </g>
    </svg>
  );
}

/* ---------- "nima uchun" illustratsiyalari (chiziq bilan chiziladi) ---------- */
function WhyArt({ k }: { k: number }) {
  if (k === 0)
    return (
      <svg viewBox="0 0 200 120" aria-hidden="true">
        <path className="dr" pathLength={1} d="M100 22V100M74 104H126M38 40H162" />
        <circle className="dr" pathLength={1} cx="100" cy="20" r="6" />
        <path className="dr" pathLength={1} d="M38 40 24 72M38 40 52 72M162 40 148 72M162 40 176 72" />
        <path className="dr ac" pathLength={1} d="M20 72Q38 90 56 72ZM144 72Q162 90 180 72Z" />
      </svg>
    );
  if (k === 1)
    return (
      <svg viewBox="0 0 200 120" aria-hidden="true">
        <path className="dr" pathLength={1} d="M46 50H150L140 30H56Z" />
        <path className="dr" pathLength={1} d="M54 50V104H142V50M86 104V74H110V104M62 62H80V80H62ZM118 62H134V80H118Z" />
        <path className="dr" pathLength={1} d="M40 104H156" />
        <circle className="dr ac" pathLength={1} cx="156" cy="34" r="17" />
        <path className="dr ac" pathLength={1} d="M148 34l6 6 11-12" />
      </svg>
    );
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true">
      <path className="dr" pathLength={1} d="M30 104H150M40 104V78M62 104V66M84 104V72M106 104V52" />
      <path className="dr ac" pathLength={1} d="M36 70 62 52 86 60 118 34" />
      <circle className="dr" pathLength={1} cx="140" cy="54" r="24" />
      <path className="dr" pathLength={1} d="M157 71 180 96" />
      <path className="dr ac" pathLength={1} d="M130 54h20M140 44v20" />
    </svg>
  );
}

/* ---------- jarayon ikonkalari ---------- */
function StepIco({ k }: { k: number }) {
  const d = [
    "M12 6h14l8 8v22H12zM26 6v8h8M17 22h12M17 28h8",
    "M6 14h12l4 4h20v20H6zM22 28a5 5 0 1 0 10 0 5 5 0 1 0-10 0M31 32l5 5",
    "M24 40s-12-11-12-20a12 12 0 0 1 24 0c0 9-12 20-12 20zM20 20a4 4 0 1 0 8 0 4 4 0 1 0-8 0",
    "M24 6a12 12 0 1 0 0 24 12 12 0 1 0 0-24M18 18l4 4 8-8M17 29l-5 13 7-3 5 5 2-13M31 29l5 13-7-3-5 5",
  ][k];
  return <svg viewBox="0 0 48 48" aria-hidden="true"><path className="dr" pathLength={1} d={d} /></svg>;
}

export function StandardsPage({ lang }: { lang: Lang }) {
  const D = dl(lang);
  const CRIT = D.CRIT;
  const LV = D.LEVELS;
  /* illustrative score report form (no real or sample brand behind it) */
  const sample = { n: tx(lang, "Brend nomi"), no: "FSA-2026-0000", v: tx(lang, "2 yil"), cs: [10, 14, 13, 9, 9, 9, 9, 9, 4, 5], sc: 91, g: "MOS-F3" };
  const [hRef, hOn] = useSeen<HTMLDivElement>(0.1);
  const [wRef, wOn] = useSeen<HTMLDivElement>();
  const [pRef, pOn] = useSeen<HTMLDivElement>();
  const [eRef, eOn] = useSeen<HTMLDivElement>(0.2);
  const [rRef, rOn] = useSeen<HTMLDivElement>(0.2);
  const [lRef, lOn] = useSeen<HTMLDivElement>(0.3);
  const [sel, setSel] = useState(1);
  const c = CRIT[sel];

  // donut segmentlari
  let acc = 0;
  const segs = CRIT.map((x, i) => { const s = { i, w: x.w, o: acc }; acc += x.w; return s; });

  const why: [string, string][] = [
    [tx(lang, "Nima uchun kerak"), tx(lang, "Bozorda franshiza sifati turlicha. Standart «yaxshi franshiza» nima ekanini oʻlchanadigan qiladi.")],
    [tx(lang, "Franchayzorga"), tx(lang, "Sifatni mustaqil tasdiqlash va franchayzilar ishonchini oshirish.")],
    [tx(lang, "Franchayziga"), tx(lang, "Sotib olishdan oldin aniq savollar roʻyxati va xavflarni koʻrish.")],
  ];
  const steps: [string, string][] = [
    [tx(lang, "Ariza"), tx(lang, "Brend onlayn ariza va dastlabki anketani toʻldiradi.")],
    [tx(lang, "Hujjatlar tahlili"), tx(lang, "Mustaqil baholovchilar shartnoma, P&L va qoʻllanmalarni tekshiradi.")],
    [tx(lang, "Joyida audit"), tx(lang, "Ishlayotgan nuqtalar joyida va yashirin xaridor orqali tekshiriladi.")],
    [tx(lang, "Ball va sertifikat"), tx(lang, "10 mezon boʻyicha ball, daraja va reyestr raqami beriladi.")],
  ];
  const revoke = [
    tx(lang, "Brend notoʻgʻri yoki soxta maʼlumot bergani aniqlansa"),
    tx(lang, "Qayta tekshiruvda umumiy ball 50 dan pastga tushsa"),
    tx(lang, "MOS-F1 darajasida kamchiliklar 6 oy ichida tuzatilmasa"),
    tx(lang, "Brend qayta tekshiruvdan bosh tortsa"),
    tx(lang, "Sertifikat yoki FSA belgisi notoʻgʻri ishlatilsa"),
  ];
  const appeal: [string, string][] = [
    [tx(lang, "Yozma murojaat."), tx(lang, "Brend nomi, reyestr raqami va qaysi mezon balliga rozi emasligingizni yozing, dalillarni ilova qiling.")],
    [tx(lang, "Qayta koʻrib chiqish."), tx(lang, "Murojaatni dastlabki baholashda qatnashmagan boshqa mustaqil baholovchi koʻradi.")],
    [tx(lang, "Yakuniy qaror."), tx(lang, "Qarorni Standart kengashi qabul qiladi. Brend sabablari yozilgan yozma javob oladi.")],
  ];
  const gk = ["a", "b", "c", "x"];

  return (
    <>
      {/* HERO */}
      <section className="cx st-hero">
        <div className="w st-hg" ref={hRef}>
          <div className="st-hin">
            <div className="kick">{tx(lang, "Standart")} v1.0 · 2026</div>
            <h1>{tx(lang, "Franshizani oʻlchashning")} <em>{tx(lang, "yagona standarti.")}</em></h1>
            <p className="st-lead">{tx(lang, "Franshizani baholash uchun 10 ta ochiq mezon va 100 ballik tizim. Franchayzor oʻz tizimini standart bilan solishtiradi, franchayzi esa nimaga qarash kerakligini biladi.")}</p>
            <div className="st-btns">
              <a className="pill pw" href="#mezonlar">{tx(lang, "Mezonlarni koʻrish")}<span aria-hidden="true">↓</span></a>
              <a className="pill pg" href={PDF.standard(lang)} download>{t(lang, "dlPdf")}</a>
            </div>
            <div className="st-kp">
              <div><b>10</b>{" "}<span>{tx(lang, "mezon")}</span></div>
              <div><b>100</b>{" "}<span>{tx(lang, "ballik shkala")}</span></div>
              <div><b>MOS-F</b>{" "}<span>{tx(lang, "3 ta daraja")}</span></div>
              <div><b>2</b>{" "}<span>{tx(lang, "yilgacha sertifikat")}</span></div>
            </div>
          </div>
          <div className="st-art"><HeroSheet on={hOn} total={tx(lang, "Umumiy ball")} /></div>
        </div>
      </section>

      {/* NIMA UCHUN */}
      <section className="st-sec">
        <div className="w">
          <div className="st-hd"><div className="kick">{tx(lang, "Gʻoya")}</div><h2>{tx(lang, "Bitta oʻlchov — hamma uchun tushunarli")}</h2></div>
          <div className={`st-why${wOn ? " on" : ""}`} ref={wRef}>
            {why.map(([h, p], i) => (
              <div key={h} className="st-wc" style={{ "--d": i } as V}>
                <div className="st-wa"><WhyArt k={i} /></div>
                <h3>{h}</h3><p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JARAYON */}
      <section className="st-sec st-soft">
        <div className="w">
          <div className="st-hd"><div className="kick">{tx(lang, "Jarayon")}</div><h2>{tx(lang, "Baholash qanday oʻtadi")}</h2><p>{tx(lang, "Hujjatlar va joyidagi tekshiruv: ball faqat isbotlangan maʼlumotga beriladi.")}</p></div>
          <div className={`st-pr${pOn ? " on" : ""}`} ref={pRef}>
            <svg className="st-pl" viewBox="0 0 1000 4" preserveAspectRatio="none" aria-hidden="true"><path className="dr" pathLength={1} d="M0 2H1000" /></svg>
            {steps.map(([h, p], i) => (
              <div key={h} className="st-ps" style={{ "--d": i } as V}>
                <div className="st-pi"><StepIco k={i} /><em>{i + 1}</em></div>
                <h3>{h}</h3><p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEZONLAR + BALLAR TAQSIMOTI */}
      <section className="st-sec" id="mezonlar">
        <div className="w">
          <div className="st-hd"><div className="kick">{tx(lang, "Mezonlar")}</div><h2>{tx(lang, "10 mezon va ballar taqsimoti")}</h2><p>{tx(lang, "Eng katta vazn — model isboti va moliyaviy shaffoflikda: franchayzi uchun eng muhim xavflar shu yerda.")}</p></div>
          <div className={`st-ex${eOn ? " on" : ""}`} ref={eRef}>
            <div className="st-stack" role="list" aria-label={tx(lang, "Ballar taqsimoti")}>
              {CRIT.map((x, i) => (
                <button type="button" role="listitem" key={x.t} className={i === sel ? "sel" : ""} style={{ flexGrow: x.w, "--d": i } as V} onClick={() => setSel(i)} onMouseEnter={() => setSel(i)} title={`${x.t} · ${x.w}`}>
                  <span>{x.w}</span>
                </button>
              ))}
            </div>
            <div className="st-eg">
              <div className="st-dn">
                <svg viewBox="0 0 240 240" aria-hidden="true">
                  <defs><mask id="stdm"><circle className="st-dm" cx="120" cy="120" r="92" pathLength={1} transform="rotate(-90 120 120)" /></mask></defs>
                  <g mask="url(#stdm)" transform="rotate(-90 120 120)">
                    {segs.map((s) => (
                      <circle key={s.i} className={`st-seg${s.i === sel ? " sel" : ""}${s.w >= 15 ? " hi" : ""}`} cx="120" cy="120" r="92" pathLength={100}
                        strokeDasharray={`${s.w - 0.9} ${100 - s.w + 0.9}`} strokeDashoffset={-s.o}
                        onMouseEnter={() => setSel(s.i)} onClick={() => setSel(s.i)} />
                    ))}
                  </g>
                </svg>
                <div className="st-dc"><b key={sel}>{c.w}</b>{" "}<span>{unit(lang, "pts")} / 100</span>{" "}<small>{sel + 1}. {c.t}</small></div>
              </div>
              <div className="st-ls">
                {CRIT.map((x, i) => (
                  <div key={x.t} className={`st-it${i === sel ? " sel" : ""}`} style={{ "--d": i, "--w": x.w / 15 } as V}>
                    <button type="button" onClick={() => setSel(i)} aria-expanded={i === sel}>
                      <span className="n">{String(i + 1).padStart(2, "0")}</span>
                      <span className="tt">{x.t}</span>
                      <span className="br"><i /></span>
                      <b>{x.w}</b>
                    </button>
                    <div className="st-bd"><div>
                      <p>{x.d}</p>
                      <ul>{x.l.map((y) => <li key={y}>{y}</li>)}</ul>
                    </div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="st-full">
            <div><b>{tx(lang, "Har bir mezon — standartning alohida boʻlimi")}</b>{" "}<p>{tx(lang, "Saytda 10 ta boʻlim va ularning ballari berilgan. Boʻlim ichidagi batafsil talablar toʻliq standart PDF faylida.")}</p></div>
            <a className="pill pd" href={PDF.standard(lang)} download>{tx(lang, "Toʻliq standart (PDF)")}<span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>

      {/* NATIJA VARAQASI (IELTS kabi) */}
      <section className="st-sec st-dark">
        <div className="w st-rg">
          <div className="st-rt-t">
            <div className="kick">{tx(lang, "Natija")}</div>
            <h2>{tx(lang, "IELTS sertifikati kabi aniq natija")}</h2>
            <p>{tx(lang, "Har bir baholangan brend rasmiy natija varaqasini oladi: har mezon boʻyicha ball, umumiy ball, daraja va reyestrda tekshiriladigan raqam.")}</p>
            <ul className="st-rl">
              <li>{tx(lang, "Ballar mezonlar kesimida koʻrsatiladi")}</li>
              <li>{tx(lang, "Raqam orqali reyestrda tekshiriladi")}</li>
              <li>{tx(lang, "Amal qilish muddati yozilgan")}</li>
            </ul>
            <Link className="pill pw" href={`/${lang}/rating`}>{tx(lang, "Reyting haqida")}<span aria-hidden="true">↗</span></Link>
          </div>
          <div className={`st-rep${rOn ? " on" : ""}`} ref={rRef}>
            <div className="st-rh"><Logo height={22} /><span>Franchise Score Report</span></div>
            <div className="st-rm">
              <div><small>{tx(lang, "Brend")}</small>{" "}<b>{sample.n}</b></div>
              <div><small>{tx(lang, "Reyestr raqami")}</small>{" "}<b>{sample.no}</b></div>
              <div><small>{tx(lang, "Amal qiladi")}</small>{" "}<b>{sample.v}</b></div>
            </div>
            <div className="st-rr">
              {CRIT.map((x, i) => (
                <div key={x.t} style={{ "--d": i, "--k": (sample.cs[i] ?? 0) / x.w } as V}>
                  <span>{x.t}</span><i><u /></i>{" "}<b>{sample.cs[i]}<small>/{x.w}</small></b>
                </div>
              ))}
            </div>
            <div className="st-rf">
              <div className="st-ro"><small>{tx(lang, "Umumiy ball")}</small>{" "}<b>{sample.sc}</b>{" "}<span>/ 100</span></div>
              <svg className="st-sg" viewBox="0 0 160 40" aria-hidden="true"><path className="dr" pathLength={1} d="M6 30c10-16 20-18 20-6s-4 14 6 6 12-18 18-10-2 11 7 7 13-11 19-5 6 8 16 2 14-5 22-1 14 2 22-4" /></svg>
              <div className="st-stamp" aria-label={`${tx(lang, "Daraja")} ${sample.g}`}><b>{sample.g.replace("MOS-", "")}</b>{" "}<small>MOS-F</small></div>
            </div>
            <p className="st-note">{tx(lang, "Natija varaqasi shakli. Raqamlar tushunarli boʻlishi uchun misol sifatida berilgan.")}</p>
          </div>
        </div>
      </section>

      {/* DARAJALAR */}
      <section className="st-sec">
        <div className="w">
          <div className="st-hd"><div className="kick">{tx(lang, "Darajalar")}</div><h2>{tx(lang, "Baholash natijalari")}</h2><p>{tx(lang, "Ball qaysi oraliqqa tushsa, shu daraja va sertifikat muddati beriladi.")}</p></div>
          <div className={`st-lv${lOn ? " on" : ""}`} ref={lRef}>
            <div className="st-scale">
              <div className="st-zn">
                <i className="x" style={{ flexGrow: 50 }} /><i className="c" style={{ flexGrow: 20 }} /><i className="b" style={{ flexGrow: 15 }} /><i className="a" style={{ flexGrow: 15 }} />
              </div>
              <div className="st-tk"><span style={{ left: "0%" }}>0</span>{" "}<span style={{ left: "50%" }}>50</span>{" "}<span style={{ left: "70%" }}>70</span>{" "}<span style={{ left: "85%" }}>85</span>{" "}<span style={{ left: "100%" }}>100</span></div>
              <div className="st-mk" style={{ "--x": `${sample.sc}%` } as V}><b>{sample.sc}</b></div>
            </div>
            <div className="st-lc">
              {LV.map((l, i) => (
                <div key={l.g + i} className={`st-l ${gk[i]}`} style={{ "--d": i } as V}>
                  <div className="st-lg2">{certified(l) ? l.g : "✕"}</div>
                  <h3>{l.n}</h3>
                  <span className="rg">{l.r}</span>
                  <p>{l.d}</p>
                  <span className="tm">{certified(l) ? `${tx(lang, "Sertifikat")}: ${l.term}` : l.g}</span>
                </div>
              ))}
            </div>
            <LevelScale lang={lang} />
            <div className="st-year">
              <span className="st-lg2">MOS-F3</span>
              <div><h3>{tx(lang, "MOS-F3 uchun har yili yengil nazorat")}</h3><p>{tx(lang, "Hujjatlar yangilanadi, franchayzilar soʻrovi oʻtkaziladi, shikoyatlar tekshiriladi.")}</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* BEKOR QILISH + EʼTIROZ */}
      <section className="st-sec st-soft" id="bekor-qilish">
        <div className="w">
          <div className="st-hd"><div className="kick">{tx(lang, "Nazorat")}</div><h2>{tx(lang, "Sertifikatni bekor qilish va eʼtiroz")}</h2><p>{tx(lang, "Sertifikat bir marta beriladigan qogʻoz emas: shart buzilsa, u toʻxtatiladi yoki bekor qilinadi.")}</p></div>
          <div className="st-two">
            <article className="st-rule">
              <h3>{tx(lang, "Sertifikat qachon bekor qilinadi")}</h3>
              <ul>{revoke.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="st-rn">{tx(lang, "Holat reyestrda koʻrinadi: avval «toʻxtatilgan», keyin «bekor qilingan». Bekor qilingan sertifikat reyestrdan oʻchirilmaydi.")} <Link href={`/${lang}/verify`}>{tx(lang, "Reyestrni ochish")} →</Link></p>
            </article>
            <article className="st-rule bl" id="etiroz">
              <h3>{tx(lang, "Natijaga qanday eʼtiroz bildiriladi")}</h3>
              <ol>{appeal.map(([h, p]) => <li key={h}><b>{h}</b> {p}</li>)}</ol>
              <p className="st-rn">{tx(lang, "Eʼtiroz uchun pochta:")} <a href={`mailto:${D.CONTACT.cert}`}>{D.CONTACT.cert}</a></p>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="st-sec st-cta">
        <div className="w st-cg">
          <div>
            <h2>{tx(lang, "Brendingizni standart boʻyicha baholating")}</h2>
            <p>{tx(lang, "10 mezon, 100 ball va MOS-F darajasi. Ariza qoldiring, biz siz bilan bogʻlanamiz.")}</p>
            <p className="st-mail">{tx(lang, "Baholash va sertifikat boʻyicha:")} <a href={`mailto:${dl(lang).CONTACT.cert}`}>{dl(lang).CONTACT.cert}</a></p>
          </div>
          <div className="st-cb">
            <ApplyButton className="pill pd" source="Standartlar" sheet={SHEETS.standardsEval} title={tx(lang, "Brendimni baholatish")}>{tx(lang, "Brendimni baholatish")}<span aria-hidden="true">→</span></ApplyButton>
            <a className="pill pw" href="#mezonlar">{tx(lang, "Mezonlarni koʻrish")}<span aria-hidden="true">↑</span></a>
          </div>
        </div>
      </section>
    </>
  );
}
