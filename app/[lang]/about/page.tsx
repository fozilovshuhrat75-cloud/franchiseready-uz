import type { Metadata } from "next";
import Image from "next/image";
import { ApplyButton } from "@/components/Apply";
import { Icon, PageHead, TrnNotice } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "about"), description: "FSA — franşiza bozorida işonç va şaffoflikni oşiriş uçun tuzilgan mustaqil assotsiatsiya. Missiya, tarix, rahbariyat, IFA bilan aloqa.", alternates: { canonical: `/${lang}/about` } };
}

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "about")} lead="FSA — franşiza bozorida işonç va şaffoflikni oşiriş uçun tuzilgan mustaqil, notijorat assotsiatsiya." />
      <section className="band"><div className="w">
        <div className="grid g2" style={{ gap: "clamp(28px,5vw,80px)" }}>
          <div><div className="kick">Missiya</div><h2>Franşiza — tuşunarli va xavfsiz investitsiya bölişi kerak</h2></div>
          <div><p className="lead">Markaziy Osiyoda franşizani tanlaş va sotiş uçun yagona, oçiq standartni yaratamiz. Françayzerlarga sifatni isbotlaşga, investorlarga esa ongli qaror qabul qilişga yordam beramiz.</p></div>
        </div>
        <div className="grid g4" style={{ marginTop: 48 }}>
          {[["cert", "Mustaqillik", "Baholaş natijasi aʼzolik töloviga boğliq emas."], ["search", "Oçiqlik", "Mezonlar va baholaş tizimi hammaga oçiq."], ["chart", "Professionallik", "Xalqaro tajriba va mahalliy bozor bilimi."], ["talk", "Hamjamiyat", "Françayzer, investor va ekspertlar bir maydonda."]].map(([ic, h, p]) => (
            <div key={h} className="card"><Icon k={ic} /><h3>{h}</h3><p style={{ margin: 0 }}>{p}</p></div>
          ))}
        </div>
      </div></section>
      <section className="band soft"><div className="w">
        <div className="sh"><h2>Tarix</h2><p className="mut sm">{t(lang, "sample")}</p></div>
        <div className="tl">
          {[["2025", "Ğoya va işçi guruh", "inFran tajribasi asosida bozor muammolari örganildi, assotsiatsiya konsepsiyasi tuzildi."], ["2026", "FSA taʼsis etildi", "fsa.uz domeni olindi, birinçi aʼzolar qabul qilindi."], ["2026", "Birinçi bozor tadqiqoti", "Özbekiston franşiza bozori böyiça birinçi yillik tadqiqot çop etildi."], ["2026", "Standart v1.0 va reyting", "10 mezon va 100 ballik baholaş tizimi eʼlon qilindi, birinçi brendlar baholandi."], ["2027", "Kengayiş", "Markaziy Osiyo bozorlari va xalqaro hamkorlik."]].map(([y, h, p], i) => (
            <div key={i}><b className="y">{y}</b><div><h3>{h}</h3><p>{p}</p></div></div>
          ))}
        </div>
      </div></section>
      <section className="band"><div className="w">
        <div className="sh"><h2>Rahbariyat va jamoa</h2></div>
        <div className="grid g4 team">
          <div><div className="av"><Image src="/jk.webp" alt="Jurabek Kulnazarov" fill sizes="300px" style={{ objectFit: "cover", objectPosition: "50% 18%" }} /></div><h3>Jurabek Kulnazarov</h3><p className="mut">Asosçi, rais · inFran asosçisi, IFA aʼzosi</p></div>
          {["Ijroçi direktor", "Standartlar böyiça ekspert", "Tadqiqotlar rahbari"].map((r) => (
            <div key={r}><div className="av">—</div><h3>{r}</h3><p className="mut">Ism va surat tez orada</p></div>
          ))}
        </div>
      </div></section>
      <section className="band dark"><div className="w grid g2" style={{ gap: "clamp(28px,5vw,80px)", alignItems: "center" }}>
        <div><div className="kick">Xalqaro aloqalar</div><h2>IFA bilan aloqa</h2><p className="lead">FSA asosçisi International Franchise Association (IFA) aʼzosi. Standartimiz xalqaro amaliyotga tayanadi va mahalliy bozorga moslaştirilgan.</p></div>
        <div className="kpis" style={{ background: "#2e2e2c", borderColor: "#2e2e2c" }}>
          <div className="kpi" style={{ background: "#1f1f1e" }}><b style={{ color: "var(--or)" }}>IFA</b><span>International Franchise Association</span></div>
          <div className="kpi" style={{ background: "#1f1f1e" }}><b>CA</b><span>Markaziy Osiyo uçun standart</span></div>
        </div>
      </div></section>
      <section className="band"><div className="w">
        <div className="sh"><h2>Hujjatlar</h2></div>
        <div className="grid g3 docs">
          {[["Ustav", "PDF"], ["Davlat röyxatidan ötganlik guvohnomasi", "PDF"], ["Franşiza standarti v1.0", "PDF"]].map(([h, s]) => (
            <ApplyButton key={h} className="" source={`Hujjat: ${h}`} title={h} gate="doc" style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", border: "1px solid var(--line)", borderRadius: 14, background: "var(--card)", color: "var(--ink)", font: "inherit", textAlign: "left", cursor: "pointer" }}>
              <span className="pdf">PDF</span><div><b>{h}</b><span style={{ display: "block", fontSize: 14, color: "var(--mut)" }}>{s}</span></div>
            </ApplyButton>
          ))}
        </div>
      </div></section>
    </>
  );
}
