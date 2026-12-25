"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ApplyButton } from "@/components/Apply";
import { BgVideo } from "@/components/Cinema";
import type { Lang } from "@/lib/i18n";
import { media } from "@/lib/media";
import { tx } from "@/lib/tx";
import "../app/fix19.css";
import { useSeen } from "@/lib/seen";
import { COUNCIL, DIRECTOR } from "@/lib/data";
import { SHEETS } from "@/lib/sheets";


export function AboutPage({ lang }: { lang: Lang }) {
  const [sRef, sOn] = useSeen<HTMLDivElement>();
  const scores: [string, string, string, number, string][] = [
    ["IELTS", tx(lang, "Ingliz tili"), "7.5", 7.5 / 9, "/ 9"],
    ["TOEFL", tx(lang, "Ingliz tili"), "102", 102 / 120, "/ 120"],
    ["MOS-F", tx(lang, "Franshiza"), "91", 0.91, "/ 100"],
  ];
  const values: [string, string, string][] = [
    ["01", tx(lang, "Mustaqillik"), tx(lang, "Baholash natijasi toʻlovga ham, aʼzolikka ham bogʻliq emas.")],
    ["02", tx(lang, "Ochiqlik"), tx(lang, "Mezonlar va baholash tizimi hammaga ochiq.")],
    ["03", tx(lang, "Professionallik"), tx(lang, "Xalqaro tajriba va mahalliy bozor bilimi.")],
    ["04", tx(lang, "Hamjamiyat"), tx(lang, "Franchayzor, franchayzi va mustaqil baholovchilar bir maydonda.")],
  ];

  return (
    <>
      {/* hero */}
      <section className="cx ab-hero">
        <BgVideo src={media("manifest-globe.mp4")} poster={media("manifest-globe.jpg")} className="ab-vid" />
        <div className="w ab-hin">
          <div className="kick">{tx(lang, "Biz haqimizda")}</div>
          <h1><span className="l1">{tx(lang, "IELTS tilni oʻlchaydi.")}</span><br /><em>{tx(lang, "MOS-F — franshizani.")}</em></h1>
          <p className="ab-lead">{tx(lang, "FSA — franshiza bozorida ishonch va shaffoflikni oshirish uchun tuzilgan mustaqil, notijorat assotsiatsiya. Biz franshizaga xalqaro darajadagi yagona ball beramiz.")}</p>
          <div className="ab-btns">
            <Link className="pill pw" href={`/${lang}/standards`}>{tx(lang, "Standartni oʻqish")}<span aria-hidden="true">↗</span></Link>
            <ApplyButton className="pill pg" source="Biz haqimizda" sheet={SHEETS.aboutEval} title={tx(lang, "Brendimni baholatish")}>{tx(lang, "Brendimni baholatish")}</ApplyButton>
          </div>
        </div>
      </section>

      {/* IELTS analogy */}
      <section className="ab-sec">
        <div className="w">
          <div className="ab-hd">
            <div className="kick">{tx(lang, "Gʻoya")}</div>
            <h2>{tx(lang, "Franshiza uchun IELTS")}</h2>
            <p>{tx(lang, "Universitet talabaning tilini IELTS balli orqali bir zumda tushunadi. Franchayzi ham franshizani MOS-F balli orqali xuddi shunday tez va ishonchli baholashi kerak.")}</p>
          </div>
          <div className={`ab-sc${sOn ? " on" : ""}`} ref={sRef}>
            {scores.map(([n, sub, v, k, max], i) => (
              <div key={n} className={`ab-s${n === "MOS-F" ? " fsa" : ""}`} style={{ "--k": k, "--d": i } as React.CSSProperties}>
                <div className="ab-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle className="p" cx="60" cy="60" r="52" pathLength={1} /></svg><b>{v}<small>{max}</small></b></div>
                <h3>{n}</h3><span>{sub}</span>
              </div>
            ))}
          </div>
          <div className="ab-why">
            <div><b>{tx(lang, "Bitta raqam")}</b>{" "}<p>{tx(lang, "10 mezon bitta 100 ballik natijaga jamlanadi.")}</p></div>
            <div><b>{tx(lang, "Bir xil qoida")}</b>{" "}<p>{tx(lang, "Har bir brend bir xil metodika bilan baholanadi.")}</p></div>
            <div><b>{tx(lang, "Sertifikat")}</b>{" "}<p>{tx(lang, "MOS-F1, F2, F3 daraja va reyestrda tekshiriladigan raqam.")}</p></div>
          </div>
        </div>
      </section>

      {/* mission + values */}
      <section className="ab-sec ab-dark">
        <div className="w">
          <div className="ab-mis">
            <div><div className="kick">{tx(lang, "Missiya")}</div><h2>{tx(lang, "Franshiza — tushunarli va xavfsiz investitsiya boʻlishi kerak")}</h2></div>
            <p>{tx(lang, "Oʻzbekistonda franshizani tanlash va baholash uchun yagona, ochiq standartni yaratamiz. Franchayzorga sifatini isbotlash, franchayziga esa ongli tanlash uchun asos beramiz.")}</p>
          </div>
          <div className="ab-vals">
            {values.map(([n, h, p]) => <div key={n} className="ab-v"><i>{n}</i><h3>{h}</h3><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      {/* leadership */}
      <section className="ab-sec ab-soft">
        <div className="w ab-lead-g">
          <div className="ab-ph">
            <Image src="/jk4.webp" alt={tx(lang, "Jurabek Kulnazarov")} fill sizes="(max-width:900px) 100vw, 480px" style={{ objectFit: "cover", objectPosition: "50% 4%" }} />
          </div>
          <div className="ab-fd">
            <div className="kick">{tx(lang, "Rahbariyat")}</div>
            <blockquote>«{tx(lang, "Franshiza — bu shunchaki biznes emas, tayyor tizim. Tizimni esa oʻlchash mumkin.")}»</blockquote>
            <h3>{tx(lang, "Jurabek Kulnazarov")}</h3>
            <p className="ab-role">{tx(lang, "FSA asoschisi")}</p>
            <p className="ab-bio">{tx(lang, "FSA faoliyatini ijrochi direktor boshqaradi. Kengash raisi va aʼzolari franchayzorlar orasidan saylanadi. MOS-F standartlari boʻyicha qarorlarni standart kengashlari qabul qiladi.")}</p>
            {DIRECTOR && <p className="ab-bio"><b>{DIRECTOR}</b> — {tx(lang, "FSA ijrochi direktori")}</p>}
          </div>
        </div>
      </section>

      {/* independence */}
      <section className="ab-sec ab-dark" id="mustaqillik">
        <div className="w ab-ifa">
          <div>
            <div className="kick">{tx(lang, "Mustaqillik")}</div>
            <h2>{tx(lang, "Baholaymiz, lekin sotmaymiz")}</h2>
            <p>{tx(lang, "FSA — notijorat assotsiatsiya. Biz baholaymiz, lekin maslahat bermaymiz va franshiza sotmaymiz. Baholashni FSA reyestridagi mustaqil baholovchilar oʻtkazadi. Toʻlov natijaga taʼsir qilmaydi.")}</p>
          </div>
          <div className="ab-ifa-c ab-ind">
            <Link href={`/${lang}/independence`}><b>{tx(lang, "Devor qoidalari")}</b>{" "}<span>{tx(lang, "Baholash va sotuvni ajratadigan ochiq qoidalar")}</span><i aria-hidden="true">→</i></Link>
            <Link href={`/${lang}/ethics`}><b>{tx(lang, "Etika kodeksi")}</b>{" "}<span>{tx(lang, "Aʼzolar, baholovchilar va xodimlar uchun tamoyillar")}</span><i aria-hidden="true">→</i></Link>
            <Link href={`/${lang}/verify`}><b>{tx(lang, "Sertifikatlar reyestri")}</b>{" "}<span>{tx(lang, "Har bir sertifikatning darajasi, sanasi va holati")}</span><i aria-hidden="true">→</i></Link>
          </div>
        </div>
      </section>

      {/* council */}
      <section className="ab-sec" id="kengash">
        <div className="w">
          <div className="ab-hd">
            <div className="kick">{tx(lang, "Kengash")}</div>
            <h2>{tx(lang, "Qarorni kim qabul qiladi")}</h2>
            <p>{tx(lang, "Kengash raisi va aʼzolari franchayzorlar orasidan saylanadi. MOS-F standartlari boʻyicha qarorlarni standart kengashlari qabul qiladi.")}</p>
          </div>
          {COUNCIL.length > 0 ? (
            <ul className="ab-cn">{COUNCIL.map(([n, r, c]) => <li key={n}><span>{n.split(" ").map((w) => w[0]).join("").slice(0, 2)}</span><div><b>{n}</b>{" "}<small>{tx(lang, r)} · {c}</small></div></li>)}</ul>
          ) : (
            <>
              <div className="ab-why ab-gov">
                <div><b>{tx(lang, "Kengash")}</b>{" "}<p>{tx(lang, "Raisi va aʼzolari franchayzorlar orasidan saylanadi. Aʼzolik arizalarini koʻrib chiqadi.")}</p></div>
                <div><b>{tx(lang, "Standart kengashlari")}</b>{" "}<p>{tx(lang, "MOS-F standartlari, mezonlar va eʼtirozlar boʻyicha yakuniy qarorni qabul qiladi.")}</p></div>
                <div><b>{tx(lang, "Ijrochi direktor")}</b>{" "}<p>{tx(lang, "FSA ning kundalik faoliyatini boshqaradi.")}</p></div>
              </div>
              <p className="ab-soon">{tx(lang, "Tarkib tasdiqlangach, kengash aʼzolarining ismi va lavozimi shu yerda eʼlon qilinadi.")}</p>
            </>
          )}
        </div>
      </section>
    </>
  );
}
