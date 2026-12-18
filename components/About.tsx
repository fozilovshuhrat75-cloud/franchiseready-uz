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


export function AboutPage({ lang }: { lang: Lang }) {
  const [sRef, sOn] = useSeen<HTMLDivElement>();
  const scores: [string, string, string, number, string][] = [
    ["IELTS", tx(lang, "Ingliz tili"), "7.5", 7.5 / 9, "/ 9"],
    ["TOEFL", tx(lang, "Ingliz tili"), "102", 102 / 120, "/ 120"],
    ["MOS-F", tx(lang, "Franşiza"), "91", 0.91, "/ 100"],
  ];
  const values: [string, string, string][] = [
    ["01", tx(lang, "Mustaqillik"), tx(lang, "Baholaş natijasi aʼzolik töloviga boğliq emas.")],
    ["02", tx(lang, "Oçiqlik"), tx(lang, "Mezonlar va baholaş tizimi hammaga oçiq.")],
    ["03", tx(lang, "Professionallik"), tx(lang, "Xalqaro tajriba va mahalliy bozor bilimi.")],
    ["04", tx(lang, "Hamjamiyat"), tx(lang, "Françayzor, françayzi va ekspertlar bir maydonda.")],
  ];

  return (
    <>
      {/* hero */}
      <section className="cx ab-hero">
        <BgVideo src={media("manifest-globe.mp4")} poster={media("manifest-globe.jpg")} className="ab-vid" />
        <div className="w ab-hin">
          <div className="kick">{tx(lang, "Biz haqimizda")}</div>
          <h1>{tx(lang, "IELTS tilni ölçaydi.")}<br /><em>{tx(lang, "MOS-F — franşizani.")}</em></h1>
          <p className="ab-lead">{tx(lang, "FSA — franşiza bozorida işonç va şaffoflikni oşiriş uçun tuzilgan mustaqil, notijorat assotsiatsiya. Biz franşizaga xalqaro darajadagi yagona ball beramiz.")}</p>
          <div className="ab-btns">
            <Link className="pill pw" href={`/${lang}/standards`}>{tx(lang, "Standartni öqiş")}<span aria-hidden="true">↗</span></Link>
            <ApplyButton className="pill pg" source="Biz haqimizda" title={tx(lang, "Brendimni baholatiş")}>{tx(lang, "Brendimni baholatiş")}</ApplyButton>
          </div>
        </div>
      </section>

      {/* IELTS analogy */}
      <section className="ab-sec">
        <div className="w">
          <div className="ab-hd">
            <div className="kick">{tx(lang, "Ğoya")}</div>
            <h2>{tx(lang, "Franşiza uçun IELTS")}</h2>
            <p>{tx(lang, "Universitet talabaning tilini IELTS balli orqali bir zumda tuşunadi. Françayzi ham franşizani MOS-F balli orqali xuddi şunday tez va işonçli baholaşi kerak.")}</p>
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
            <div><b>{tx(lang, "Sertifikat")}</b><p>{tx(lang, "MOS-F1, F2, F3 daraja va reyestrda tekşiriladigan raqam.")}</p></div>
          </div>
        </div>
      </section>

      {/* mission + values */}
      <section className="ab-sec ab-dark">
        <div className="w">
          <div className="ab-mis">
            <div><div className="kick">{tx(lang, "Missiya")}</div><h2>{tx(lang, "Franşiza — tuşunarli va xavfsiz investitsiya bölişi kerak")}</h2></div>
            <p>{tx(lang, "Markaziy Osiyoda franşizani tanlaş va sotiş uçun yagona, oçiq standartni yaratamiz. Françayzorlarga sifatni isbotlaşga, françayzilarga esa ongli qaror qabul qilişga yordam beramiz.")}</p>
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
            <Image src="/jk2.webp" alt={tx(lang, "Jurabek Kulnazarov")} fill sizes="(max-width:900px) 100vw, 480px" style={{ objectFit: "cover", objectPosition: "50% 18%" }} />
          </div>
          <div className="ab-fd">
            <div className="kick">{tx(lang, "Rahbariyat")}</div>
            <blockquote>«{tx(lang, "Franşiza — bu tayyor biznes emas, tayyor tizim. Tizimni esa ölçaş mumkin.")}»</blockquote>
            <h3>{tx(lang, "Jurabek Kulnazarov")}</h3>
            <p className="ab-role">{tx(lang, "FSA asosçisi va raisi")}</p>
            <p className="ab-bio">{tx(lang, "Jurabek Kulnazarov — franşiza upakovkasi va rivojlantiriş bilan şuğullanuvçi inFran kompaniyasi asosçisi, International Franchise Association (IFA) aʼzosi. U franşiza bozoriga yagona va oçiq ölçov kerakligini körib, FSA ni taʼsis etdi.")}</p>
            <div className="ab-aff">
              <a className="ab-af in" href={INFRAN_URL} target="_blank" rel="noopener noreferrer">
                <span className="ab-af-l">inFran</span>
                <span className="ab-af-t"><b>{tx(lang, "inFran asosçisi")}</b><small>{tx(lang, "Franşiza upakovkasi va rivojlantiriş")}</small></span>
                <i aria-hidden="true">↗</i>
              </a>
              <div className="ab-af ifa">
                <span className="ab-af-l img"><img src="/img/ifa-logo.webp" alt="IFA — International Franchise Association" width={272} height={82} loading="lazy" /></span>
                <span className="ab-af-t"><b>{tx(lang, "IFA aʼzosi")}</b><small>International Franchise Association</small></span>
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
            <p>{tx(lang, "FSA asosçisi International Franchise Association (IFA) aʼzosi. Standartimiz xalqaro amaliyotga tayanadi va mahalliy bozorga moslaştirilgan.")}</p>
          </div>
          <div className="ab-ifa-c">
            <div className="ab-ifa-top"><b>IFA</b><span>International Franchise Association</span></div>
            <ul>
              <li><i>✓</i>{tx(lang, "Asosçi IFA aʼzosi")}</li>
              <li><i>✓</i>{tx(lang, "Xalqaro metodikaga tayangan standart")}</li>
              <li><i>✓</i>{tx(lang, "Markaziy Osiyo uçun standart")}</li>
            </ul>
          </div>
        </div>
      </section>

    </>
  );
}
