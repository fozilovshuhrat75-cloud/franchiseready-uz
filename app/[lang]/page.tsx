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
import { CONTACT, FRANCHISES, NEWS, RESEARCH, SECTORS, SERVICES, usd } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";

const CHAPTERS: Chapter[] = [
  { t: "Hujjatlar", v: "doc", alt: "Franshiza hujjatlari tahlili", href: "/standards", p: "Franshiza paketi, shartnoma va P&L: har bir band yuridik va moliyaviy jihatdan tekshiriladi. Yashirin to'lov va bir tomonlama shartlar shu yerda chiqadi." },
  { t: "Moliya", v: "fin", alt: "Moliyaviy model", href: "/research", p: "Investitsiya, qoplanish muddati va marja franchayzer va'dasi bilan emas, amaldagi filiallar raqamlari bilan qayta hisoblanadi." },
  { t: "Audit", v: "aud", alt: "Joyida audit", href: "/services", p: "Ekspertlarimiz amaldagi filiallarga borib, standartlar qog'ozda emas, hayotda ishlashini tekshiradi." },
  { t: "Ball", v: "score", alt: "100 ballik baho", href: "/rating", p: "Natija 10 mezon bo'yicha 100 ballik ochiq shkalaga aylanadi. Har bir ball qayerdan kelgani ko'rinib turadi." },
  { t: "Sertifikat", v: "cert", alt: "FSA sertifikati", href: "/membership", p: "A, B yoki C darajali sertifikat beriladi va har yili qayta tekshiriladi. Investor buni bir bosishda tekshira oladi." },
];

const HUB_L: [string, string][] = [
  ["Hujjatlar tahlili", "Shartnoma, P&L, franshiza paketi"],
  ["Moliyaviy model", "Investitsiya, qoplanish, marja"],
  ["Joyida audit", "Nuqtalar va franchayzilar bilan suhbat"],
];
const HUB_R: [string, string][] = [
  ["10 mezon bo'yicha ball", "100 ballik ochiq shkala"],
  ["Reyting va sertifikat", "A, B, C darajalari"],
  ["Yillik monitoring", "Daraja har yili qayta tasdiqlanadi"],
];

const RES: [string, string, string, string][] = [
  ["Qo'llanma", "Franshiza shartnomasida nimani tekshirish kerak", "Imzolashdan oldin investor beradigan asosiy savollar.", "PDF · 12 bet"],
  ["Shablon", "Franshiza paketining minimal tarkibi", "Franchayzer investorga beradigan hujjatlar ro'yxati.", "DOCX · tahrirlanadi"],
  ["Keys", "Bitta filialdan tarmoqqa: o'zbek brendi tajribasi", "Raqamlar, xatolar va qanday tuzatilgani.", "PDF · 8 daqiqa"],
];

const FAQ: [string, string][] = [
  ["FSA bahosi nima beradi?", "Franshizaning 10 ta ochiq mezon bo'yicha mustaqil bahosi: 100 ballik shkala, daraja (A, B, C) va xavflar ro'yxati. Investor qaror qabul qilishdan oldin franshizani boshqalar bilan solishtira oladi."],
  ["Baholashni kim o'tkazadi?", "FSA ekspertlari: hujjatlar tahlili, nuqtalarga tashrif va franchayzilar bilan anonim suhbat asosida. Saytdagi bepul test esa faqat tavsiya beradi."],
  ["Baholash uchun kim to'laydi?", "Baholash va sertifikatlash uchun franchayzer to'laydi. Reyting va onlayn test investorlar uchun bepul. Muayyan franshizani chuqur tekshirish — investor uchun alohida xizmat."],
  ["Natija to'lovga bog'liqmi?", "Yo'q. Ball faqat mezonlar bo'yicha qo'yiladi, metodika ochiq. Past ball olgan brendga tuzatishlar rejasi beriladi."],
  ["Natijalar hammaga ochiqmi?", "Ha, franchayzer roziligi bilan reytingda ochiq e'lon qilinadi: ball, daraja, mezonlar va asosiy raqamlar."],
  ["Sertifikat qancha muddatga beriladi?", "A darajada 2 yilga, B darajada 1 yilga, C darajada 6 oyga (kamchiliklarni tuzatish sharti bilan)."],
];

export default async function Home({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const certified = FRANCHISES.filter((f) => f.g !== "—").length;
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
            <span className="hx-tag"><i />Mustaqil franshiza reytingi</span>
            <span className="hx-tag">10 mezon · 100 ball</span>
          </div>
          <h1 id="hx-h">{(() => { const w = t(lang, "heroT").split(" "); return <>{w.slice(0, -2).join(" ")} <em>{w.slice(-2).join(" ")}</em></>; })()}</h1>
          <p className="lead">{t(lang, "heroL")}</p>
          <HeroSearch lang={lang} />
          <div className="hx-cta">
            <Link className="pill pw" href={`/${lang}/check`}>Franshizani tekshirish<span aria-hidden="true">↗</span></Link>
            <Link className="pill pg" href={`/${lang}/services`}>Brendimni baholatish</Link>
          </div>
          <div className="qchips">
            {SECTORS.slice(0, 4).map((x) => <Link key={x} href={`/${lang}/rating?s=${encodeURIComponent(x)}`}>{x}</Link>)}
            <Link href={`/${lang}/rating?inv=20`}>$20 minggacha</Link>
          </div>
        </div>
        <div className="hx-float f1" aria-hidden="true"><b className="fi">★</b><span>Reytingda<strong>{FRANCHISES.length} brend</strong></span></div>
        <div className="hx-float f2" aria-hidden="true"><b className="fi">✓</b><span>Sertifikat<strong>A · B · C</strong></span></div>
      </section>

      <section className="w hx-sheet" aria-label="Franshiza reytingi: eng yuqori ball olgan brendlar">
        <div className="hs-head">
          <div className="hs-t"><Logo height={16} /><span>Reyting · {RESEARCH.year}</span></div>
          <Link className="lnk" href={`/${lang}/rating`}>To&apos;liq reyting →</Link>
        </div>
        <div className="hs-row">
          {FRANCHISES.slice(0, 5).map((f, i) => (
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
          {[...FRANCHISES, ...FRANCHISES].map((f, i) => (
            <span key={i}><b>{f.n}</b><em>{f.sc}</em><i className={`gr g${f.gk}`}>{f.g}</i></span>
          ))}
        </div>
      </div>

      <section className="w" aria-label="FSA raqamlarda">
        <div className="stats">
          <div className="stat"><b>{FRANCHISES.length}</b><span>baholangan franshiza</span></div>
          <div className="stat"><b>{certified}</b><span>sertifikatlangan brend</span></div>
          <div className="stat"><b>10</b><span>ochiq baholash mezoni</span></div>
          <div className="stat"><b>100</b><span>ballik shkala</span></div>
        </div>
        <Note>{t(lang, "sample")}: brendlar va ballar shartli, haqiqiy reyting emas.</Note>
      </section>

      <Manifest
        text="Franshiza — bu tayyor biznes emas, tayyor tizim. Tizimni esa o'lchash mumkin."
        accent={2}
        by="Jurabek Kulnazarov, FSA asoschisi"
        video={media("manifest-globe.mp4")}
        poster={media("manifest-globe.jpg")}
      />
      <Chapters items={CHAPTERS.map((c) => ({ ...c, href: `/${lang}${c.href}` }))} cta="Batafsil" />

      <section className="w hub" aria-labelledby="hub-h">
        <div className="hub-in">
          <div className="hub-hd">
            <div className="kick">Bitta tizim</div>
            <h2 id="hub-h">Franshizaning to&apos;liq bahosi — bitta joyda</h2>
            <p>Hujjatlardan tortib joyidagi auditgacha: har bir bosqich bitta standart bo&apos;yicha o&apos;lchanadi va ochiq ballga aylanadi.</p>
          </div>
          <div className="hub-map">
            <svg className="hub-lines" viewBox="0 0 1000 360" preserveAspectRatio="none" aria-hidden="true">
              {[60, 180, 300].map((y) => <path key={`l${y}`} d={`M375 ${y} C 425 ${y}, 405 180, 440 180`} />)}
              {[60, 180, 300].map((y) => <path key={`r${y}`} d={`M625 ${y} C 575 ${y}, 595 180, 560 180`} />)}
            </svg>
            <ul className="hub-col">
              {HUB_L.map(([h, p]) => <li key={h}><b>{h}</b><span>{p}</span></li>)}
            </ul>
            <div className="hub-core"><span className="hub-logo"><Logo height={18} /></span><small>Standart FSA-1</small></div>
            <ul className="hub-col">
              {HUB_R.map(([h, p]) => <li key={h}><b>{h}</b><span>{p}</span></li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="w">
          <div className="sh"><h2>Eng yuqori ball olgan franshizalar</h2><Link className="lnk" href={`/${lang}/rating`}>To&apos;liq reyting →</Link></div>
          <div className="grid g3">{FRANCHISES.slice(0, 6).map((f) => <BrandCard key={f.id} f={f} lang={lang} />)}</div>
        </div>
      </section>

      <section className="band">
        <div className="w"><Gauge /></div>
      </section>

      <section className="band dark hcheck">
        <div className="w"><CertCheck lang={lang} /></div>
      </section>

      <section className="band">
        <div className="w aud">
          <div className="a1">
            <h3 style={{ fontSize: "clamp(24px,2.6vw,32px)" }}>Franchayzerlar uchun</h3>
            <p>Brendingiz franshizaga tayyorligini mustaqil tasdiqlang.</p>
            <ul><li>Standartga moslik bo&apos;yicha baholash va sertifikat</li><li>Reytingda ishonchli brend sifatida chiqish</li><li>Franshiza paketi va shartnoma bo&apos;yicha audit</li></ul>
            <ApplyButton className="btn b3 arrow" source="Bosh sahifa — franchayzer" title="Brendimni baholatish">Brendimni baholatish</ApplyButton>
          </div>
          <div className="a2">
            <h3 style={{ fontSize: "clamp(24px,2.6vw,32px)" }}>Investorlar uchun</h3>
            <p style={{ color: "#bdbdb8" }}>Franshizani sotib olishdan oldin xavflarni ko&apos;ring.</p>
            <ul><li>Ochiq reyting va 10 mezon bo&apos;yicha ballar</li><li>3 tagacha franshizani yonma-yon solishtirish</li><li>Bepul onlayn test: franshizani o&apos;zingiz baholang</li></ul>
            <Link className="btn b1 arrow" href={`/${lang}/check`}>{t(lang, "check")}</Link>
          </div>
        </div>
      </section>

      <section className="band soft">
        <div className="w mkt">
          <div>
            <div className="kick">Tadqiqot · {RESEARCH.year}</div>
            <h2>O&apos;zbekiston franshiza bozori {RESEARCH.year}</h2>
            <p className="lead">{RESEARCH.summary}</p>
            <Link className="btn b3 arrow" href={`/${lang}/research`}>Tadqiqotni o&apos;qish</Link>
          </div>
          <div className="kpis">
            {RESEARCH.kpis.slice(0, 4).map(([v, l, h]) => (<div key={l} className={`kpi${h ? " hl" : ""}`}><b>{v}</b><span>{l}</span></div>))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="w">
          <div className="sh"><div><div className="kick">Resurs markazi</div><h2>Qo&apos;llanmalar, keyslar va shablonlar</h2></div></div>
          <div className="grid g3">
            {RES.map(([tag, h, p, m], i) => (
              <ApplyButton key={h} className={`res${i === 1 ? " alt" : ""}`} source={`Resurs: ${h}`} title={h} gate="pdf">
                <span className="thumb" aria-hidden="true"><span className="rt">{tag}</span></span>
                <span className="rb"><span className="rh">{h}</span><span className="mut">{p}</span><span className="meta">{m} · Yuklab olish ↓</span></span>
              </ApplyButton>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="w">
          <div className="sh"><h2>Biz nima qilamiz</h2><Link className="lnk" href={`/${lang}/services`}>{t(lang, "services")} →</Link></div>
          <div className="grid g4">
            {SERVICES.slice(0, 4).map((s) => (
              <Link key={s.id} className="card" href={`/${lang}/services#${s.id}`}><Icon k={s.icon} /><h3>{s.t}</h3><p>{s.d}</p><span className="lnk">{t(lang, "more")}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="band dark">
        <div className="w lead-b">
          <div className="ph">
            <Image src="/jk.webp" alt="Jurabek Kulnazarov, FSA asoschisi" fill sizes="(max-width:820px) 90vw, 40vw" style={{ objectFit: "cover", objectPosition: "50% 20%" }} />
            <span className="tri" />
          </div>
          <div>
            <div className="kick">Rahbariyat</div>
            <blockquote>«Franshiza — bu tayyor biznes emas, tayyor tizim. Tizimni esa o&apos;lchash mumkin.»</blockquote>
            <h3 style={{ marginBottom: 4 }}>Jurabek Kulnazarov</h3>
            <p className="mut">FSA asoschisi · inFran asoschisi</p>
            <div className="badges"><span className="bd"><i />IFA a&apos;zosi</span><span className="bd"><i />inFran asoschisi</span></div>
            <Link className="btn b2 arrow" href={`/${lang}/about`}>{t(lang, "about")}</Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="w">
          <Slider label="Hamkorlar" items={["inFran", "IFA", "Hamkor 1", "Hamkor 2", "Hamkor 3", "Hamkor 4", "Hamkor 5"]} />
        </div>
      </section>

      <section className="band soft">
        <div className="w">
          <div className="sh"><h2>So&apos;nggi yangiliklar</h2><Link className="lnk" href={`/${lang}/news`}>Barcha yangiliklar →</Link></div>
          <div className="news">{NEWS.slice(0, 3).map((n, i) => <PostCard key={n.s} n={n} i={i} lang={lang} />)}</div>
        </div>
      </section>

      <section className="band">
        <div className="w grid g2" style={{ gap: "clamp(28px,5vw,80px)", alignItems: "start" }}>
          <div><div className="kick">Savol-javob</div><h2>Ko&apos;p beriladigan savollar</h2><p className="lead">Javob topmadingizmi? Telegramga yozing: {CONTACT.telegram}</p></div>
          <div className="acc">
            {FAQ.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary><span className="n">{String(i + 1).padStart(2, "0")}</span><span>{q}</span><span className="wt" /><span className="pl" aria-hidden="true" /></summary>
                <div className="body" style={{ gridTemplateColumns: "minmax(0,1fr)" }}><p className="mut" style={{ margin: 0 }}>{a}</p></div>
              </details>
            ))}
          </div>
          <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
        </div>
      </section>

      <Finale
        kick="Taxminlar davri tugadi"
        a="Taxmin bilan tanlash"
        b="shu yerda tugaydi."
        p="Franshizani sotib olishdan oldin uning ballini bilib oling. Yoki o'z brendingizni baholatib, investorlar ishonchini qozoning."
        href={`/${lang}/check`}
        cta="Franshizani tekshirish"
        video={media("finale-city.mp4")}
        poster={media("finale-city.jpg")}
      />

      <section className="band soft" id="ariza">
        <div className="w formwrap">
          <div>
            <div className="kick">{t(lang, "apply")}</div>
            <h2>{t(lang, "formT")}</h2>
            <p className="lead">Baholash, sertifikatlash, a&apos;zolik yoki konsultatsiya bo&apos;yicha savolingizni qoldiring.</p>
            <dl className="cl-list">
              <div><dt>Telefon</dt><dd><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></dd></div>
              <div><dt>Telegram</dt><dd><a href={CONTACT.telegramHref}>{CONTACT.telegram}</a></dd></div>
            </dl>
          </div>
          <div className="fbox"><LeadForm lang={lang} source="Bosh sahifa" /></div>
        </div>
      </section>
    </>
  );
}
