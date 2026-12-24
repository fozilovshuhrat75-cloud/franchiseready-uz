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
import { INFRAN_URL } from "@/lib/data";
import { SHEETS } from "@/lib/sheets";


export function AboutPage({ lang }: { lang: Lang }) {
  const [sRef, sOn] = useSeen<HTMLDivElement>();
  const scores: [string, string, string, number, string][] = [
    ["IELTS", tx(lang, "Ingliz tili"), "7.5", 7.5 / 9, "/ 9"],
    ["TOEFL", tx(lang, "Ingliz tili"), "102", 102 / 120, "/ 120"],
    ["MOS-F", tx(lang, "Franshiza"), "91", 0.91, "/ 100"],
  ];
  const values: [string, string, string][] = [
    ["01", tx(lang, "Mustaqillik"), tx(lang, "Baholash natijasi aʼzolik toʻloviga bogʻliq emas.")],
    ["02", tx(lang, "Ochiqlik"), tx(lang, "Mezonlar va baholash tizimi hammaga ochiq.")],
    ["03", tx(lang, "Professionallik"), tx(lang, "Xalqaro tajriba va mahalliy bozor bilimi.")],
    ["04", tx(lang, "Hamjamiyat"), tx(lang, "Franchayzor, franchayzi va ekspertlar bir maydonda.")],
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
            <div><b>{tx(lang, "Bitta raqam")}</b><p>{tx(lang, "10 mezon bitta 100 ballik natijaga jamlanadi.")}</p></div>
            <div><b>{tx(lang, "Bir xil qoida")}</b><p>{tx(lang, "Har bir brend bir xil metodika bilan baholanadi.")}</p></div>
            <div><b>{tx(lang, "Sertifikat")}</b><p>{tx(lang, "MOS-F1, F2, F3 daraja va reyestrda tekshiriladigan raqam.")}</p></div>
          </div>
        </div>
      </section>

      {/* mission + values */}
      <section className="ab-sec ab-dark">
        <div className="w">
          <div className="ab-mis">
            <div><div className="kick">{tx(lang, "Missiya")}</div><h2>{tx(lang, "Franshiza — tushunarli va xavfsiz investitsiya boʻlishi kerak")}</h2></div>
            <p>{tx(lang, "Markaziy Osiyoda franshizani tanlash va baholash uchun yagona, ochiq standartni yaratamiz. Franchayzorlarga sifatni isbotlashga, franchayzilarga esa ongli qaror qabul qilishga yordam beramiz.")}</p>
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
            <Image src="/jk3.webp" alt={tx(lang, "Jurabek Kulnazarov")} fill sizes="(max-width:900px) 100vw, 480px" style={{ objectFit: "cover", objectPosition: "50% 30%" }} />
          </div>
          <div className="ab-fd">
            <div className="kick">{tx(lang, "Rahbariyat")}</div>
            <blockquote>«{tx(lang, "Franshiza — bu shunchaki biznes emas, tayyor tizim. Tizimni esa oʻlchash mumkin.")}»</blockquote>
            <h3>{tx(lang, "Jurabek Kulnazarov")}</h3>
            <p className="ab-role">{tx(lang, "FSA asoschisi va raisi")}</p>
            <p className="ab-bio">{tx(lang, "Jurabek Kulnazarov — franshiza upakovkasi va rivojlantirish bilan shugʻullanuvchi inFran kompaniyasi asoschisi, International Franchise Association (IFA) supplier aʼzosi. U franshiza bozoriga yagona va ochiq oʻlchov kerakligini koʻrib, FSA ni taʼsis etdi.")}</p>
            <div className="ab-aff">
              <a className="ab-af in" href={INFRAN_URL} target="_blank" rel="noopener noreferrer">
                <span className="ab-af-l img"><img src="/img/infran-logo.webp" alt="inFran" width={1338} height={444} loading="lazy" /></span>
                <span className="ab-af-t"><b>{tx(lang, "inFran asoschisi")}</b><small>{tx(lang, "Franshiza upakovkasi va rivojlantirish")}</small></span>
                <i aria-hidden="true">↗</i>
              </a>
              <div className="ab-af ifa">
                <span className="ab-af-l img"><img src="/img/ifa-logo.webp" alt="IFA — International Franchise Association" width={272} height={82} loading="lazy" /></span>
                <span className="ab-af-t"><b>{tx(lang, "IFA supplier aʼzosi")}</b><small>International Franchise Association</small></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IFA */}
      <section className="ab-sec ab-dark">
        <div className="w ab-ifa">
          <div>
            <div className="kick">{tx(lang, "Xalqaro aloqalar")}</div>
            <h2>{tx(lang, "IFA bilan aloqa")}</h2>
            <p>{tx(lang, "FSA asoschisi International Franchise Association (IFA) supplier aʼzosi. Standartimiz xalqaro amaliyotga tayanadi va mahalliy bozorga moslashtirilgan.")}</p>
          </div>
          <div className="ab-ifa-c">
            <div className="ab-ifa-top"><b>IFA</b><span>International Franchise Association</span></div>
            <ul>
              <li><i>✓</i>{tx(lang, "Asoschi IFA supplier aʼzosi")}</li>
              <li><i>✓</i>{tx(lang, "Xalqaro metodikaga tayangan standart")}</li>
              <li><i>✓</i>{tx(lang, "Markaziy Osiyo uchun standart")}</li>
            </ul>
          </div>
        </div>
      </section>

    </>
  );
}
