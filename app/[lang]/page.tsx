import Image from "next/image";
import Link from "next/link";
import { ApplyButton } from "@/components/Apply";
import { Bento } from "@/components/Bento";
import { LeadForm } from "@/components/LeadForm";
import { CertCheck, Gauge } from "@/components/Extras";
import { Logo } from "@/components/Logo";
import { BgVideo, Finale, Manifest, type Chapter } from "@/components/Cinema";
import { Process } from "@/components/Process";
import { MarketPulse } from "@/components/Market";
import "../fix14.css";
import "../fix15.css";
import { media } from "@/lib/media";
import "../fix4.css";
import { Icon, JsonLd, LevelScale, Note, PostCard, TrnNotice } from "@/components/ui";
import { NEWS_LIVE, TELEGRAM_LIVE, certified, dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { loc, tx } from "@/lib/tx";
import { SHEETS } from "@/lib/sheets";

const CHAPTERS: Chapter[] = [
  { t: "Hujjatlar", v: "doc", alt: "Franshiza hujjatlari tahlili", href: "/standards", p: "Franshiza paketi, shartnoma va P&L: har bir band standart talablari bilan solishtiriladi. Yashirin toʻlov va bir tomonlama shartlar shu yerda chiqadi." },
  { t: "Moliya", v: "fin", alt: "Moliyaviy model", href: "/research", p: "Investitsiya, qoplanish muddati va marja franchayzor vaʼdasi bilan emas, amaldagi filiallar raqamlari bilan qayta hisoblanadi." },
  { t: "Audit", v: "aud", alt: "Joyida audit", href: "/services", p: "Mustaqil baholovchilar amaldagi filiallarga borib, standartlar qogʻozda emas, hayotda ishlashini tekshiradi." },
  { t: "Ball", v: "score", alt: "100 ballik baho", href: "/rating", p: "Natija 10 mezon boʻyicha 100 ballik ochiq shkalaga aylanadi. Har bir ball qayerdan kelgani koʻrinib turadi." },
  { t: "Sertifikat", v: "cert", alt: "FSA sertifikati", href: "/verify", p: "MOS-F1, F2 yoki F3 darajali sertifikat beriladi, eng yuqorisi — MOS-F3. Franchayzi sertifikatni bir bosishda tekshira oladi." },
];

const FAQ: [string, string][] = [
  ["MOS-F bahosi nima beradi?", "Franshizaning 10 ta ochiq mezon boʻyicha mustaqil bahosi: 100 ballik shkala, daraja (MOS-F1, F2, F3) va kamchiliklar roʻyxati. Franchayzi qaror qabul qilishdan oldin franshizaning kuchli va zaif tomonlarini koʻradi."],
  ["Baholashni kim oʻtkazadi?", "FSA reyestridagi mustaqil baholovchilar. inFran xodimlari baholamaydi."],
  ["Baholash uchun kim toʻlaydi?", "Baholash va sertifikatlash uchun franchayzor toʻlaydi. Reyting, reyestr, onlayn test va tekshiruv chek-listi hamma uchun bepul."],
  ["Natija toʻlovga bogʻliqmi?", "Yoʻq. Toʻlov natijaga taʼsir qilmaydi: ball faqat mezonlar boʻyicha qoʻyiladi, metodika ochiq."],
  ["Past ball olsa nima boʻladi?", "Kamchiliklar roʻyxati beriladi. Tuzatish rejasini FSA tuzmaydi."],
  ["Natijalar ochiqmi?", "Sertifikat olgan brend reyestrda majburiy koʻrsatiladi. Sertifikat olmagan brendning natijasi ochiqlanmaydi."],
  ["Sertifikat qancha muddatga beriladi?", "MOS-F3 · Namunaviy — 85–100 ball, sertifikat 2 yil. Har yili yengil nazorat: hujjatlar yangilanadi, franchayzilar soʻrovi oʻtkaziladi, shikoyatlar tekshiriladi. MOS-F2 · Mos — 70–84 ball, sertifikat 1 yil. MOS-F1 · Shartli mos — 50–69 ball, sertifikat 6 oy, kamchiliklar 6 oy ichida tuzatiladi. Sertifikatsiz — 0–49 ball, kamchiliklar roʻyxati beriladi."],
];

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <section className="hx" aria-labelledby="hx-h">
        <div className="hx-bg" aria-hidden="true">
          <BgVideo src={media("hero-cafe.mp4")} poster={media("hero-cafe.jpg")} className="hx-vid" />
          <div className="hx-glow" />
          <svg className="hx-floor" viewBox="0 0 1200 400" preserveAspectRatio="none">
            {Array.from({ length: 25 }, (_, k) => <line key={`v${k}`} x1={600} y1={0} x2={-1200 + k * 150} y2={400} />)}
            {[0, 30, 70, 125, 200, 300, 400].map((y) => <line key={`h${y}`} x1={0} y1={y} x2={1200} y2={y} />)}
          </svg>
          <svg className="hx-beams" viewBox="0 0 600 700" preserveAspectRatio="xMaxYMid slice">
            {["#3a1400", "#5a1f00", "#8a2e00", "#c24000", "#ff5200"].map((c, k) => (
              <path key={k} d={`M${120 + k * 70} 700 L${420 + k * 70} 0 L${452 + k * 70} 0 L${152 + k * 70} 700Z`} fill={c} />
            ))}
          </svg>
          <div className="hx-grain" />
        </div>
        <div className="w hx-in">
          <div className="hx-tags">
            <span className="hx-tag"><i />{tx(lang, "Mustaqil franshiza reytingi")}</span>{" "}
            <span className="hx-tag">{tx(lang, "10 mezon · 100 ball")}</span>
          </div>
          <h1 id="hx-h">{(() => { const w = t(lang, "heroT").split(" "); return <>{w.slice(0, -2).join(" ")} <em>{w.slice(-2).join(" ")}</em></>; })()}</h1>
          <p className="lead">{t(lang, "heroL")}</p>
          <div className="hx-cta">
            <Link className="pill pw" href={`/${lang}/check`}>{tx(lang, "Franshizani tekshirish")}<span aria-hidden="true">↗</span></Link>
            <Link className="pill pg" href={`/${lang}/services`}>{tx(lang, "Brendimni baholatish")}</Link>
          </div>
        </div>
        <div className="hx-float f1" aria-hidden="true"><b className="fi">★</b>{" "}<span>{tx(lang, "Metodika")}{" "}<strong>{tx(lang, "Ochiq va mustaqil")}</strong></span></div>
        <div className="hx-float f2" aria-hidden="true"><b className="fi">✓</b>{" "}<span>{tx(lang, "Sertifikat")}{" "}<strong>MOS-F1 · F2 · F3</strong></span></div>
      </section>

      <section className="w hx-sheet hx-lv" aria-label={tx(lang, "MOS-F darajalari")}>
        <div className="hs-head">
          <div className="hs-t"><Logo height={16} /><span>{tx(lang, "MOS-F darajalari")}</span></div>
          <Link className="lnk" href={`/${lang}/rating`}>{tx(lang, "Reyting haqida →")}</Link>
        </div>
        <div className="hs-row">
          {dl(lang).LEVELS.map((l, i) => (
            <Link className={`hs-it hs-l g${"ABCX"[i]}`} key={l.g} href={`/${lang}/standards`}>
              <span className="hs-lg">{certified(l) ? l.g.replace("MOS-", "") : "✕"}</span>
              <span className="hs-n"><b>{certified(l) ? `${l.g} · ${l.n}` : l.n}</b>{" "}<small>{l.r} · {certified(l) ? `${tx(lang, "sertifikat")} ${l.term}` : tx(lang, "sertifikatsiz")}</small></span>
            </Link>
          ))}
        </div>
        <LevelScale lang={lang} />
      </section>


      <section className="w paths" aria-labelledby="paths-h">
        <div className="paths-hd">
          <div className="kick">{tx(lang, "Siz kimsiz?")}</div>
          <h2 id="paths-h">{tx(lang, "Yoʻlingizni tanlang — qolganini biz koʻrsatamiz")}</h2>
        </div>
        <div className="paths-g">
          <article className="path inv">
            <div className="path-top"><span className="path-ic" aria-hidden="true">↗</span>{" "}<span className="path-tag">{tx(lang, "Franchayzilarga")}</span></div>
            <h3>{tx(lang, "Franshiza sotib olmoqchiman")}</h3>
            <p>{tx(lang, "Pulni tikishdan oldin franshizaning haqiqiy holatini biling.")}</p>
            <ol>
              <li><Link href={`/${lang}/rating`}><em>1</em>{" "}<span><b>{tx(lang, "Reytingdan tanlang")}</b>{" "}<small>{tx(lang, "Ball, daraja va asosiy raqamlar")}</small></span><i aria-hidden="true">→</i></Link></li>
              <li><Link href={`/${lang}/check`}><em>2</em>{" "}<span><b>{tx(lang, "Qoplanishni hisoblang")}</b>{" "}<small>{tx(lang, "Kalkulyator, bepul test va chek-list")}</small></span><i aria-hidden="true">→</i></Link></li>
              <li><Link href={`/${lang}/verify`}><em>3</em>{" "}<span><b>{tx(lang, "Sertifikatni tekshiring")}</b>{" "}<small>{tx(lang, "Brend nomi yoki raqami boʻyicha ochiq reyestr")}</small></span><i aria-hidden="true">→</i></Link></li>
            </ol>
            <Link className="btn b1 arrow" href={`/${lang}/rating`}>{tx(lang, "Reytingni ochish")}</Link>
          </article>
          <article className="path frz">
            <div className="path-top"><span className="path-ic" aria-hidden="true">★</span>{" "}<span className="path-tag">{tx(lang, "Franchayzorlarga")}</span></div>
            <h3>{tx(lang, "Franshiza beraman")}</h3>
            <p>{tx(lang, "Brendingiz sifatini mustaqil tasdiqlang va franchayzilar ishonchini qozoning.")}</p>
            <ol>
              <li><Link href={`/${lang}/standards`}><em>1</em>{" "}<span><b>{tx(lang, "Standartni oʻrganing")}</b>{" "}<small>{tx(lang, "10 mezon, 100 ball, darajalar")}</small></span><i aria-hidden="true">→</i></Link></li>
              <li><Link href={`/${lang}/services`}><em>2</em>{" "}<span><b>{tx(lang, "Baholashdan oʻting")}</b>{" "}<small>{tx(lang, "Hujjatlar tahlili va joyida audit")}</small></span><i aria-hidden="true">→</i></Link></li>
              <li><Link href={`/${lang}/verify`}><em>3</em>{" "}<span><b>{tx(lang, "Sertifikat va reyestr")}</b>{" "}<small>{tx(lang, "MOS-F1, F2 yoki F3 daraja va reyestrda joy")}</small></span><i aria-hidden="true">→</i></Link></li>
            </ol>
            <ApplyButton className="btn b3 arrow" source={tx("uz", "Bosh sahifa — franchayzor")} sheet={SHEETS.homeEval} title={tx(lang, "Brendimni baholatish")}>{tx(lang, "Brendimni baholatish")}</ApplyButton>
          </article>
        </div>
      </section>

      <section className="w" aria-label={tx(lang, "FSA raqamlarda")}>
        <div className="stats">
          <div className="stat"><b>159+</b>{" "}<span>{tx(lang, "franshiza bilan ishlaydigan brend")}</span></div>
          <div className="stat"><b>10</b>{" "}<span>{tx(lang, "ochiq baholash mezoni")}</span></div>
          <div className="stat"><b>100</b>{" "}<span>{tx(lang, "ballik shkala")}</span></div>
          <div className="stat"><b>3</b>{" "}<span>{tx(lang, "sertifikat darajasi: MOS-F1, F2, F3")}</span></div>
        </div>
        <Note>{tx(lang, "FSA tadqiqoti, dekabr 2026")}</Note>
      </section>

      <Manifest
        kick={tx(lang, "Asosiy gʻoya")}
        text={tx(lang, "Franshiza — bu shunchaki biznes emas, tayyor tizim. Tizimni esa oʻlchash mumkin.")}
        accent={2}
        by={tx(lang, "Jurabek Kulnazarov, FSA asoschisi")}
        video={media("manifest-globe.mp4")}
        poster={media("manifest-globe.jpg")}
      />
      <Process lang={lang} steps={loc(lang, CHAPTERS).map((c) => ({ t: c.t, p: c.p, href: `/${lang}${c.href}` }))} cta={tx(lang, "Batafsil")} />


      <Bento lang={lang} />

      <section className="band">
        <div className="w"><Gauge lang={lang} /></div>
      </section>

      <section className="band dark hcheck">
        <div className="w"><CertCheck lang={lang} /></div>
      </section>


      <section className="band cx mpv">
        <BgVideo src={media("market-city.mp4")} poster={media("market-city.jpg")} className="mpv-vid" />
        <div className="w"><MarketPulse lang={lang} /></div>
      </section>


      <section className="band">
        <div className="w">
          <div className="sh"><h2>{tx(lang, "Biz nima qilamiz")}</h2><Link className="lnk" href={`/${lang}/services`}>{t(lang, "services")} →</Link></div>
          <div className="grid g4">
            {dl(lang).SERVICES.map((s) => (
              <Link key={s.id} className="card" href={`/${lang}/services#${s.id}`}><Icon k={s.icon} /><h3>{s.t}</h3><p>{s.x}</p><span className="lnk">{t(lang, "more")}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band dark">
        <div className="w lead-b">
          <div className="ph">
            <Image src="/jk2.webp" alt={tx(lang, "Jurabek Kulnazarov, FSA asoschisi")} fill sizes="(max-width:820px) 90vw, 40vw" style={{ objectFit: "cover", objectPosition: "50% 18%" }} />
            <span className="tri" />
          </div>
          <div>
            <div className="kick">{tx(lang, "Rahbariyat")}</div>
            <blockquote>{tx(lang, "«Franshiza — bu shunchaki biznes emas, tayyor tizim. Tizimni esa oʻlchash mumkin.»")}</blockquote>
            <h3 style={{ marginBottom: 4 }}>{tx(lang, "Jurabek Kulnazarov")}</h3>
            <p className="mut">{tx(lang, "FSA asoschisi")}</p>
            <p className="ld-tx">{tx(lang, "FSA faoliyatini ijrochi direktor boshqaradi. Kengash raisi va aʼzolari franchayzorlar orasidan saylanadi. MOS-F standartlari boʻyicha qarorlarni standart kengashlari qabul qiladi.")}</p>
            <Link className="btn b2 arrow" href={`/${lang}/about`}>{t(lang, "about")}</Link>
          </div>
        </div>
      </section>


      {NEWS_LIVE && (
      <section className="band soft">
        <div className="w">
          <div className="sh"><h2>{tx(lang, "Soʻnggi yangiliklar")}</h2><Link className="lnk" href={`/${lang}/news`}>{tx(lang, "Barcha yangiliklar →")}</Link></div>
          <div className="news">{dl(lang).NEWS.slice(0, 3).map((n, i) => <PostCard key={n.s} n={n} i={i} lang={lang} />)}</div>
        </div>
      </section>
      )}

      <section className="band">
        <div className="w grid g2" style={{ gap: "clamp(28px,5vw,80px)", alignItems: "start" }}>
          <div><div className="kick">{tx(lang, "Savol-javob")}</div><h2>{tx(lang, "Koʻp beriladigan savollar")}</h2><p className="lead">{TELEGRAM_LIVE ? <>{tx(lang, "Javob topmadingizmi? Telegramga yozing:")} {dl(lang).CONTACT.telegram}</> : <>{tx(lang, "Javob topmadingizmi? Qoʻngʻiroq qiling:")} <a className="nowrap" href={dl(lang).CONTACT.phoneHref}>{dl(lang).CONTACT.phone}</a></>}</p></div>
          <div className="acc">
            {loc(lang, FAQ).map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary><span className="n">{String(i + 1).padStart(2, "0")}</span>{" "}<span>{q}</span>{" "}<span className="wt" /><span className="pl" aria-hidden="true" /></summary>
                <div className="body" style={{ gridTemplateColumns: "minmax(0,1fr)" }}><p className="mut" style={{ margin: 0 }}>{a}</p></div>
              </details>
            ))}
          </div>
          <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: loc(lang, FAQ).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
        </div>
      </section>

      <Finale
        kick={tx(lang, "Taxminlar davri tugadi")}
        a={tx(lang, "Taxmin bilan tanlash")}
        b={tx(lang, "shu yerda tugaydi.")}
        p={tx(lang, "Franshizani sotib olishdan oldin uning ballini bilib oling. Yoki oʻz brendingizni baholatib, franchayzilar ishonchini qozoning.")}
        href={`/${lang}/check`}
        cta={tx(lang, "Franshizani tekshirish")}
        video={media("finale-city.mp4")}
        poster={media("finale-city.jpg")}
      />

      <section className="band soft" id="ariza">
        <div className="w formwrap">
          <div>
            <div className="kick">{t(lang, "apply")}</div>
            <h2>{t(lang, "formT")}</h2>
            <p className="lead">{tx(lang, "Sertifikatlash, aʼzolik yoki seminarlar boʻyicha savolingizni qoldiring.")}</p>
            <dl className="cl-list">
              <div><dt>{tx(lang, "Telefon")}</dt><dd><a href={dl(lang).CONTACT.phoneHref}>{dl(lang).CONTACT.phone}</a></dd></div>
              {TELEGRAM_LIVE && <div><dt>Telegram</dt><dd><a href={dl(lang).CONTACT.telegramHref}>{dl(lang).CONTACT.telegram}</a></dd></div>}
              <div><dt>Instagram</dt><dd><a href={dl(lang).CONTACT.instagramHref} target="_blank" rel="noopener noreferrer">{dl(lang).CONTACT.instagram}</a></dd></div>
            </dl>
          </div>
          <div className="fbox"><LeadForm lang={lang} source={tx(lang, "Bosh sahifa")} sheet={SHEETS.home} /></div>
        </div>
      </section>
    </>
  );
}
