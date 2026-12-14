import Image from "next/image";
import Link from "next/link";
import { ApplyButton } from "@/components/Apply";
import { HeroSearch, Slider } from "@/components/Client";
import { LeadForm } from "@/components/LeadForm";
import { CertCheck, Gauge } from "@/components/Extras";
import { Logo } from "@/components/Logo";
import { BgVideo, Chapters, Finale, Manifest, type Chapter } from "@/components/Cinema";
import { media } from "@/lib/media";
import "../fix4.css";
import { BrandCard, Icon, JsonLd, Note, PostCard, Ring, TrnNotice } from "@/components/ui";
import { usd, dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { loc, tx } from "@/lib/tx";

const CHAPTERS: Chapter[] = [
  { t: "Hujjatlar", v: "doc", alt: "Franşiza hujjatlari tahlili", href: "/standards", p: "Franşiza paketi, şartnoma va P&L: har bir band yuridik va moliyaviy jihatdan tekşiriladi. Yaşirin tölov va bir tomonlama şartlar şu yerda çiqadi." },
  { t: "Moliya", v: "fin", alt: "Moliyaviy model", href: "/research", p: "Investitsiya, qoplaniş muddati va marja françayzer vaʼdasi bilan emas, amaldagi filiallar raqamlari bilan qayta hisoblanadi." },
  { t: "Audit", v: "aud", alt: "Joyida audit", href: "/services", p: "Ekspertlarimiz amaldagi filiallarga borib, standartlar qoğozda emas, hayotda işlaşini tekşiradi." },
  { t: "Ball", v: "score", alt: "100 ballik baho", href: "/rating", p: "Natija 10 mezon böyiça 100 ballik oçiq şkalaga aylanadi. Har bir ball qayerdan kelgani körinib turadi." },
  { t: "Sertifikat", v: "cert", alt: "FSA sertifikati", href: "/membership", p: "A, B yoki C darajali sertifikat beriladi va har yili qayta tekşiriladi. Investor buni bir bosişda tekşira oladi." },
];

const HUB_L: [string, string][] = [
  ["Hujjatlar tahlili", "Şartnoma, P&L, franşiza paketi"],
  ["Moliyaviy model", "Investitsiya, qoplaniş, marja"],
  ["Joyida audit", "Nuqtalar va françayzilar bilan suhbat"],
];
const HUB_R: [string, string][] = [
  ["10 mezon böyiça ball", "100 ballik oçiq şkala"],
  ["Reyting va sertifikat", "A, B, C darajalari"],
  ["Yillik monitoring", "Daraja har yili qayta tasdiqlanadi"],
];

const RES: [string, string, string, string][] = [
  ["Qöllanma", "Franşiza şartnomasida nimani tekşiriş kerak", "Imzolaşdan oldin investor beradigan asosiy savollar.", "PDF · 12 bet"],
  ["Şablon", "Franşiza paketining minimal tarkibi", "Françayzer investorga beradigan hujjatlar röyxati.", "DOCX · tahrirlanadi"],
  ["Keys", "Bitta filialdan tarmoqqa: özbek brendi tajribasi", "Raqamlar, xatolar va qanday tuzatilgani.", "PDF · 8 daqiqa"],
];

const FAQ: [string, string][] = [
  ["FSA bahosi nima beradi?", "Franşizaning 10 ta oçiq mezon böyiça mustaqil bahosi: 100 ballik şkala, daraja (A, B, C) va xavflar röyxati. Investor qaror qabul qilişdan oldin franşizani boşqalar bilan soliştira oladi."],
  ["Baholaşni kim ötkazadi?", "FSA ekspertlari: hujjatlar tahlili, nuqtalarga taşrif va françayzilar bilan anonim suhbat asosida. Saytdagi bepul test esa faqat tavsiya beradi."],
  ["Baholaş uçun kim tölaydi?", "Baholaş va sertifikatlaş uçun françayzer tölaydi. Reyting va onlayn test investorlar uçun bepul. Muayyan franşizani çuqur tekşiriş — investor uçun alohida xizmat."],
  ["Natija tölovga boğliqmi?", "Yöq. Ball faqat mezonlar böyiça qöyiladi, metodika oçiq. Past ball olgan brendga tuzatişlar rejasi beriladi."],
  ["Natijalar hammaga oçiqmi?", "Ha, françayzer roziligi bilan reytingda oçiq eʼlon qilinadi: ball, daraja, mezonlar va asosiy raqamlar."],
  ["Sertifikat qança muddatga beriladi?", "A darajada 2 yilga, B darajada 1 yilga, C darajada 6 oyga (kamçiliklarni tuzatiş şarti bilan)."],
];

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const certified = dl(lang).FRANCHISES.filter((f) => f.g !== "—").length;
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
            <span className="hx-tag"><i />{tx(lang, "Mustaqil franşiza reytingi")}</span>
            <span className="hx-tag">{tx(lang, "10 mezon · 100 ball")}</span>
          </div>
          <h1 id="hx-h">{(() => { const w = t(lang, "heroT").split(" "); return <>{w.slice(0, -2).join(" ")} <em>{w.slice(-2).join(" ")}</em></>; })()}</h1>
          <p className="lead">{t(lang, "heroL")}</p>
          <HeroSearch lang={lang} />
          <div className="hx-cta">
            <Link className="pill pw" href={`/${lang}/check`}>{tx(lang, "Franşizani tekşiriş")}<span aria-hidden="true">↗</span></Link>
            <Link className="pill pg" href={`/${lang}/services`}>{tx(lang, "Brendimni baholatiş")}</Link>
          </div>
          <div className="qchips">
            {dl(lang).SECTORS.slice(0, 4).map((x) => <Link key={x} href={`/${lang}/rating?s=${encodeURIComponent(x)}`}>{x}</Link>)}
            <Link href={`/${lang}/rating?inv=20`}>{tx(lang, "$20 minggaça")}</Link>
          </div>
        </div>
        <div className="hx-float f1" aria-hidden="true"><b className="fi">★</b><span>{tx(lang, "Reytingda")}<strong>{dl(lang).FRANCHISES.length} {{ uz: "brend", ru: "брендов", en: "brands" }[lang]}</strong></span></div>
        <div className="hx-float f2" aria-hidden="true"><b className="fi">✓</b><span>{tx(lang, "Sertifikat")}<strong>A · B · C</strong></span></div>
      </section>

      <section className="w hx-sheet" aria-label={tx(lang, "Franşiza reytingi: eng yuqori ball olgan brendlar")}>
        <div className="hs-head">
          <div className="hs-t"><Logo height={16} /><span>{tx(lang, "Reyting ·")} {dl(lang).RESEARCH.year}</span></div>
          <Link className="lnk" href={`/${lang}/rating`}>{tx(lang, "Töliq reyting →")}</Link>
        </div>
        <div className="hs-row">
          {dl(lang).FRANCHISES.slice(0, 5).map((f, i) => (
            <Link className="hs-it" key={f.id} href={`/${lang}/rating/${f.id}`}>
              <span className="rk">{String(i + 1).padStart(2, "0")}</span>
              <span className="blogo">{f.ini}</span>
              <span className="hs-n"><b>{f.n}</b><small>{f.s}</small></span>
              <Ring f={f} />
            </Link>
          ))}
        </div>
      </section>

      <div className="tick" aria-hidden="true">
        <div className="tick-in">
          {[...dl(lang).FRANCHISES, ...dl(lang).FRANCHISES].map((f, i) => (
            <span key={i}><b>{f.n}</b><em>{f.sc}</em><i className={`gr g${f.gk}`}>{f.g}</i></span>
          ))}
        </div>
      </div>

      <section className="w" aria-label={tx(lang, "FSA raqamlarda")}>
        <div className="stats">
          <div className="stat"><b>{dl(lang).FRANCHISES.length}</b><span>{tx(lang, "baholangan franşiza")}</span></div>
          <div className="stat"><b>{certified}</b><span>{tx(lang, "sertifikatlangan brend")}</span></div>
          <div className="stat"><b>10</b><span>{tx(lang, "oçiq baholaş mezoni")}</span></div>
          <div className="stat"><b>100</b><span>{tx(lang, "ballik şkala")}</span></div>
        </div>
        <Note>{t(lang, "sample")}{tx(lang, ": brendlar va ballar şartli, haqiqiy reyting emas.")}</Note>
      </section>

      <Manifest
        text={tx(lang, "Franşiza — bu tayyor biznes emas, tayyor tizim. Tizimni esa ölçaş mumkin.")}
        accent={2}
        by={tx(lang, "Jurabek Kulnazarov, FSA asosçisi")}
        video={media("manifest-globe.mp4")}
        poster={media("manifest-globe.jpg")}
      />
      <Chapters lang={lang} items={loc(lang, CHAPTERS).map((c) => ({ ...c, href: `/${lang}${c.href}` }))} cta={tx(lang, "Batafsil")} />

      <section className="w hub" aria-labelledby="hub-h">
        <div className="hub-in">
          <div className="hub-hd">
            <div className="kick">{tx(lang, "Bitta tizim")}</div>
            <h2 id="hub-h">{tx(lang, "Franşizaning töliq bahosi — bitta joyda")}</h2>
            <p>{tx(lang, "Hujjatlardan tortib joyidagi auditgaça: har bir bosqiç bitta standart böyiça ölçanadi va oçiq ballga aylanadi.")}</p>
          </div>
          <div className="hub-map">
            <svg className="hub-lines" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
              {[60, 180, 300].map((y) => <path key={`l${y}`} d={`M375 ${y} C 425 ${y}, 405 180, 440 180`} />)}
              {[60, 180, 300].map((y) => <path key={`r${y}`} d={`M625 ${y} C 575 ${y}, 595 180, 560 180`} />)}
            </svg>
            <ul className="hub-col">
              {loc(lang, HUB_L).map(([h, p]) => <li key={h}><b>{h}</b><span>{p}</span></li>)}
            </ul>
            <div className="hub-core"><span className="hub-logo"><Logo height={18} /></span><small>{tx(lang, "Standart FSA-1")}</small></div>
            <ul className="hub-col">
              {loc(lang, HUB_R).map(([h, p]) => <li key={h}><b>{h}</b><span>{p}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="w">
          <div className="sh"><h2>{tx(lang, "Eng yuqori ball olgan franşizalar")}</h2><Link className="lnk" href={`/${lang}/rating`}>{tx(lang, "Töliq reyting →")}</Link></div>
          <div className="grid g3">{dl(lang).FRANCHISES.slice(0, 6).map((f) => <BrandCard key={f.id} f={f} lang={lang} />)}</div>
        </div>
      </section>

      <section className="band">
        <div className="w"><Gauge lang={lang} /></div>
      </section>

      <section className="band dark hcheck">
        <div className="w"><CertCheck lang={lang} /></div>
      </section>

      <section className="band">
        <div className="w aud">
          <div className="a1">
            <h3 style={{ fontSize: "clamp(24px,2.6vw,32px)" }}>{tx(lang, "Françayzerlar uçun")}</h3>
            <p>{tx(lang, "Brendingiz franşizaga tayyorligini mustaqil tasdiqlang.")}</p>
            <ul><li>{tx(lang, "Standartga moslik böyiça baholaş va sertifikat")}</li><li>{tx(lang, "Reytingda işonçli brend sifatida çiqiş")}</li><li>{tx(lang, "Franşiza paketi va şartnoma böyiça audit")}</li></ul>
            <ApplyButton className="btn b3 arrow" source={tx(lang, "Boş sahifa — françayzer")} title={tx(lang, "Brendimni baholatiş")}>{tx(lang, "Brendimni baholatiş")}</ApplyButton>
          </div>
          <div className="a2">
            <h3 style={{ fontSize: "clamp(24px,2.6vw,32px)" }}>{tx(lang, "Investorlar uçun")}</h3>
            <p style={{ color: "#bdbdb8" }}>{tx(lang, "Franşizani sotib olişdan oldin xavflarni köring.")}</p>
            <ul><li>{tx(lang, "Oçiq reyting va 10 mezon böyiça ballar")}</li><li>{tx(lang, "3 tagaça franşizani yonma-yon soliştiriş")}</li><li>{tx(lang, "Bepul onlayn test: franşizani özingiz baholang")}</li></ul>
            <Link className="btn b1 arrow" href={`/${lang}/check`}>{t(lang, "check")}</Link>
          </div>
        </div>
      </section>

      <section className="band soft">
        <div className="w mkt">
          <div>
            <div className="kick">{tx(lang, "Tadqiqot ·")} {dl(lang).RESEARCH.year}</div>
            <h2>{tx(lang, "Özbekiston franşiza bozori")} {dl(lang).RESEARCH.year}</h2>
            <p className="lead">{dl(lang).RESEARCH.summary}</p>
            <Link className="btn b3 arrow" href={`/${lang}/research`}>{tx(lang, "Tadqiqotni öqiş")}</Link>
          </div>
          <div className="kpis">
            {dl(lang).RESEARCH.kpis.slice(0, 4).map(([v, l, h]) => (<div key={l} className={`kpi${h ? " hl" : ""}`}><b>{v}</b><span>{l}</span></div>))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="w">
          <div className="sh"><div><div className="kick">{tx(lang, "Resurs markazi")}</div><h2>{tx(lang, "Qöllanmalar, keyslar va şablonlar")}</h2></div></div>
          <div className="grid g3">
            {loc(lang, RES).map(([tag, h, p, m], i) => (
              <ApplyButton key={h} className={`res${i === 1 ? " alt" : ""}`} source={`Resurs: ${h}`} title={h} gate="pdf">
                <span className="thumb" aria-hidden="true"><span className="rt">{tag}</span></span>
                <span className="rb"><span className="rh">{h}</span><span className="mut">{p}</span><span className="meta">{m} {tx(lang, "· Yuklab oliş ↓")}</span></span>
              </ApplyButton>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="w">
          <div className="sh"><h2>{tx(lang, "Biz nima qilamiz")}</h2><Link className="lnk" href={`/${lang}/services`}>{t(lang, "services")} →</Link></div>
          <div className="grid g4">
            {dl(lang).SERVICES.slice(0, 4).map((s) => (
              <Link key={s.id} className="card" href={`/${lang}/services#${s.id}`}><Icon k={s.icon} /><h3>{s.t}</h3><p>{s.d}</p><span className="lnk">{t(lang, "more")}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band dark">
        <div className="w lead-b">
          <div className="ph">
            <Image src="/jk.webp" alt={tx(lang, "Jurabek Kulnazarov, FSA asosçisi")} fill sizes="(max-width:820px) 90vw, 40vw" style={{ objectFit: "cover", objectPosition: "50% 20%" }} />
            <span className="tri" />
          </div>
          <div>
            <div className="kick">{tx(lang, "Rahbariyat")}</div>
            <blockquote>{tx(lang, "«Franşiza — bu tayyor biznes emas, tayyor tizim. Tizimni esa ölçaş mumkin.»")}</blockquote>
            <h3 style={{ marginBottom: 4 }}>{tx(lang, "Jurabek Kulnazarov")}</h3>
            <p className="mut">{tx(lang, "FSA asosçisi · inFran asosçisi")}</p>
            <div className="badges"><span className="bd"><i />{tx(lang, "IFA aʼzosi")}</span><span className="bd"><i />{tx(lang, "inFran asosçisi")}</span></div>
            <Link className="btn b2 arrow" href={`/${lang}/about`}>{t(lang, "about")}</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="w">
          <Slider lang={lang} label={tx(lang, "Hamkorlar")} items={["inFran", "IFA", tx(lang, "Hamkor 1"), tx(lang, "Hamkor 2"), tx(lang, "Hamkor 3"), tx(lang, "Hamkor 4"), tx(lang, "Hamkor 5")]} />
        </div>
      </section>

      <section className="band soft">
        <div className="w">
          <div className="sh"><h2>{tx(lang, "Sönggi yangiliklar")}</h2><Link className="lnk" href={`/${lang}/news`}>{tx(lang, "Barça yangiliklar →")}</Link></div>
          <div className="news">{dl(lang).NEWS.slice(0, 3).map((n, i) => <PostCard key={n.s} n={n} i={i} lang={lang} />)}</div>
        </div>
      </section>

      <section className="band">
        <div className="w grid g2" style={{ gap: "clamp(28px,5vw,80px)", alignItems: "start" }}>
          <div><div className="kick">{tx(lang, "Savol-javob")}</div><h2>{tx(lang, "Köp beriladigan savollar")}</h2><p className="lead">{tx(lang, "Javob topmadingizmi? Telegramga yozing:")} {dl(lang).CONTACT.telegram}</p></div>
          <div className="acc">
            {loc(lang, FAQ).map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary><span className="n">{String(i + 1).padStart(2, "0")}</span><span>{q}</span><span className="wt" /><span className="pl" aria-hidden="true" /></summary>
                <div className="body" style={{ gridTemplateColumns: "minmax(0,1fr)" }}><p className="mut" style={{ margin: 0 }}>{a}</p></div>
              </details>
            ))}
          </div>
          <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: loc(lang, FAQ).map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
        </div>
      </section>

      <Finale
        kick={tx(lang, "Taxminlar davri tugadi")}
        a={tx(lang, "Taxmin bilan tanlaş")}
        b={tx(lang, "şu yerda tugaydi.")}
        p={tx(lang, "Franşizani sotib olişdan oldin uning ballini bilib oling. Yoki öz brendingizni baholatib, investorlar işonçini qozoning.")}
        href={`/${lang}/check`}
        cta={tx(lang, "Franşizani tekşiriş")}
        video={media("finale-city.mp4")}
        poster={media("finale-city.jpg")}
      />

      <section className="band soft" id="ariza">
        <div className="w formwrap">
          <div>
            <div className="kick">{t(lang, "apply")}</div>
            <h2>{t(lang, "formT")}</h2>
            <p className="lead">{tx(lang, "Baholaş, sertifikatlaş, aʼzolik yoki konsultatsiya böyiça savolingizni qoldiring.")}</p>
            <dl className="cl-list">
              <div><dt>{tx(lang, "Telefon")}</dt><dd><a href={dl(lang).CONTACT.phoneHref}>{dl(lang).CONTACT.phone}</a></dd></div>
              <div><dt>Telegram</dt><dd><a href={dl(lang).CONTACT.telegramHref}>{dl(lang).CONTACT.telegram}</a></dd></div>
            </dl>
          </div>
          <div className="fbox"><LeadForm lang={lang} source={tx(lang, "Boş sahifa")} /></div>
        </div>
      </section>
    </>
  );
}
