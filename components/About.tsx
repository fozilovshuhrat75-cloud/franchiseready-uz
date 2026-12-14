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

function useSeen<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen] as const;
}

export function AboutPage({ lang }: { lang: Lang }) {
  const [sRef, sOn] = useSeen<HTMLDivElement>();
  const [tRef, tOn] = useSeen<HTMLDivElement>();
  const scores: [string, string, string, number, string][] = [
    ["IELTS", tx(lang, "Ingliz tili"), "7.5", 7.5 / 9, "/ 9"],
    ["TOEFL", tx(lang, "Ingliz tili"), "102", 102 / 120, "/ 120"],
    ["FSA", tx(lang, "Franşiza"), "91", 0.91, "/ 100"],
  ];
  const values: [string, string, string][] = [
    ["01", tx(lang, "Mustaqillik"), tx(lang, "Baholaş natijasi aʼzolik töloviga boğliq emas.")],
    ["02", tx(lang, "Oçiqlik"), tx(lang, "Mezonlar va baholaş tizimi hammaga oçiq.")],
    ["03", tx(lang, "Professionallik"), tx(lang, "Xalqaro tajriba va mahalliy bozor bilimi.")],
    ["04", tx(lang, "Hamjamiyat"), tx(lang, "Françayzer, investor va ekspertlar bir maydonda.")],
  ];
  const story: [string, string, string][] = [
    ["2025", tx(lang, "Ğoya va işçi guruh"), tx(lang, "inFran tajribasi asosida bozor muammolari örganildi, assotsiatsiya konsepsiyasi tuzildi.")],
    ["2026", tx(lang, "FSA taʼsis etildi"), tx(lang, "fsa.uz domeni olindi, birinçi aʼzolar qabul qilindi.")],
    ["2026", tx(lang, "Standart v1.0 va reyting"), tx(lang, "10 mezon va 100 ballik baholaş tizimi eʼlon qilindi, birinçi brendlar baholandi.")],
    ["2026", tx(lang, "Birinçi bozor tadqiqoti"), tx(lang, "Özbekiston franşiza bozori böyiça birinçi yillik tadqiqot çop etildi.")],
    ["2027", tx(lang, "Kengayiş"), tx(lang, "Markaziy Osiyo bozorlari va xalqaro hamkorlik.")],
  ];
  const docs: [string, string, string][] = [
    [tx(lang, "Ustav"), "PDF · 12", "v0"],
    [tx(lang, "Davlat röyxatidan ötganlik guvohnomasi"), "PDF · 2", "v1"],
    [tx(lang, "Franşiza standarti v1.0"), "PDF · 24", "v2"],
  ];

  return (
    <>
      {/* hero */}
      <section className="cx ab-hero">
        <BgVideo src={media("manifest-globe.mp4")} poster={media("manifest-globe.jpg")} className="ab-vid" />
        <div className="w ab-hin">
          <div className="kick">{tx(lang, "Biz haqimizda")}</div>
          <h1>{tx(lang, "IELTS tilni ölçaydi.")}<br /><em>{tx(lang, "FSA — franşizani.")}</em></h1>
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
            <p>{tx(lang, "Universitet talabaning tilini IELTS balli orqali bir zumda tuşunadi. Investor ham franşizani FSA balli orqali xuddi şunday tez va işonçli baholaşi kerak.")}</p>
          </div>
          <div className={`ab-sc${sOn ? " on" : ""}`} ref={sRef}>
            {scores.map(([n, sub, v, k, max], i) => (
              <div key={n} className={`ab-s${n === "FSA" ? " fsa" : ""}`} style={{ "--k": k, "--d": i } as React.CSSProperties}>
                <div className="ab-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle className="p" cx="60" cy="60" r="52" pathLength={1} /></svg><b>{v}<small>{max}</small></b></div>
                <h3>{n}</h3><span>{sub}</span>
              </div>
            ))}
          </div>
          <div className="ab-why">
            <div><b>{tx(lang, "Bitta raqam")}</b><p>{tx(lang, "10 mezon bitta 100 ballik natijaga jamlanadi.")}</p></div>
            <div><b>{tx(lang, "Bir xil qoida")}</b><p>{tx(lang, "Har bir brend bir xil metodika bilan baholanadi.")}</p></div>
            <div><b>{tx(lang, "Sertifikat")}</b><p>{tx(lang, "A, B, C daraja va reyestrda tekşiriladigan raqam.")}</p></div>
          </div>
        </div>
      </section>

      {/* mission + values */}
      <section className="ab-sec ab-dark">
        <div className="w">
          <div className="ab-mis">
            <div><div className="kick">{tx(lang, "Missiya")}</div><h2>{tx(lang, "Franşiza — tuşunarli va xavfsiz investitsiya bölişi kerak")}</h2></div>
            <p>{tx(lang, "Markaziy Osiyoda franşizani tanlaş va sotiş uçun yagona, oçiq standartni yaratamiz. Françayzerlarga sifatni isbotlaşga, investorlarga esa ongli qaror qabul qilişga yordam beramiz.")}</p>
          </div>
          <div className="ab-vals">
            {values.map(([n, h, p]) => <div key={n} className="ab-v"><i>{n}</i><h3>{h}</h3><p>{p}</p></div>)}
          </div>
        </div>
      </section>

      {/* story */}
      <section className="ab-sec">
        <div className="w">
          <div className="ab-hd"><div className="kick">{tx(lang, "Tarix")}</div><h2>{tx(lang, "Ğoyadan standartgaça")}</h2></div>
          <div className={`ab-tl${tOn ? " on" : ""}`} ref={tRef}>
            {story.map(([y, h, p], i) => (
              <div key={i} className="ab-st" style={{ "--d": i } as React.CSSProperties}>
                <b>{y}</b><i aria-hidden="true" /><h3>{h}</h3><p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* leadership */}
      <section className="ab-sec ab-soft">
        <div className="w ab-lead-g">
          <div className="ab-ph">
            <Image src="/jk.webp" alt={tx(lang, "Jurabek Kulnazarov")} fill sizes="(max-width:900px) 100vw, 480px" style={{ objectFit: "cover", objectPosition: "50% 18%" }} />
          </div>
          <div className="ab-fd">
            <div className="kick">{tx(lang, "Rahbariyat")}</div>
            <blockquote>«{tx(lang, "Franşiza — bu tayyor biznes emas, tayyor tizim. Tizimni esa ölçaş mumkin.")}»</blockquote>
            <h3>{tx(lang, "Jurabek Kulnazarov")}</h3>
            <p className="ab-role">{tx(lang, "Asosçi, rais · inFran asosçisi, IFA aʼzosi")}</p>
            <div className="ab-badges"><span>inFran</span><span>IFA</span><span>{tx(lang, "Franşiza eksperti")}</span></div>
            <div className="ab-team">
              <div>
                <b>{tx(lang, "Jamoa şakllanmoqda")}</b>
                <p>{tx(lang, "Ijroçi direktor, standartlar eksperti va tadqiqotlar rahbari lavozimlari oçiq.")}</p>
              </div>
              <ApplyButton className="btn b1 arrow" source="Biz haqimizda — jamoa" title={tx(lang, "Jamoaga qöşiliş")}>{tx(lang, "Jamoaga qöşiliş")}</ApplyButton>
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

      {/* documents */}
      <section className="ab-sec">
        <div className="w">
          <div className="ab-hd"><div className="kick">{tx(lang, "Şaffoflik")}</div><h2>{tx(lang, "Hujjatlar")}</h2></div>
          <div className="ab-docs">
            {docs.map(([h, s, v]) => (
              <ApplyButton key={h} className="ab-doc" source={`Hujjat: ${h}`} title={h} gate="doc">
                <span className={`ab-cv ${v}`}><em>FSA</em><b>{h}</b></span>
                <span className="ab-dm"><b>{h}</b><small>{s} {tx(lang, "bet")}</small></span>
                <span className="ab-dl" aria-hidden="true">↓</span>
              </ApplyButton>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
