import type { Metadata } from "next";
import Image from "next/image";
import { ApplyButton } from "@/components/Apply";
import { Icon, PageHead, TrnNotice } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "about"), description: "FSA — franshiza bozorida ishonch va shaffoflikni oshirish uchun tuzilgan mustaqil assotsiatsiya. Missiya, tarix, rahbariyat, IFA bilan aloqa.", alternates: { canonical: `/${lang}/about` } };
}

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "about")} lead="FSA — franshiza bozorida ishonch va shaffoflikni oshirish uchun tuzilgan mustaqil, notijorat assotsiatsiya." />
      <section className="band"><div className="w">
        <div className="grid g2" style={{ gap: "clamp(28px,5vw,80px)" }}>
          <div><div className="kick">Missiya</div><h2>Franshiza — tushunarli va xavfsiz investitsiya bo&apos;lishi kerak</h2></div>
          <div><p className="lead">Markaziy Osiyoda franshizani tanlash va sotish uchun yagona, ochiq standartni yaratamiz. Franchayzerlarga sifatni isbotlashga, investorlarga esa ongli qaror qabul qilishga yordam beramiz.</p></div>
        </div>
        <div className="grid g4" style={{ marginTop: 48 }}>
          {[["cert", "Mustaqillik", "Baholash natijasi a'zolik to'loviga bog'liq emas."], ["search", "Ochiqlik", "Mezonlar va baholash tizimi hammaga ochiq."], ["chart", "Professionallik", "Xalqaro tajriba va mahalliy bozor bilimi."], ["talk", "Hamjamiyat", "Franchayzer, investor va ekspertlar bir maydonda."]].map(([ic, h, p]) => (
            <div key={h} className="card"><Icon k={ic} /><h3>{h}</h3><p style={{ margin: 0 }}>{p}</p></div>
          ))}
        </div>
      </div></section>
      <section className="band soft"><div className="w">
        <div className="sh"><h2>Tarix</h2><p className="mut sm">{t(lang, "sample")}</p></div>
        <div className="tl">
          {[["2025", "G'oya va ishchi guruh", "inFran tajribasi asosida bozor muammolari o'rganildi, assotsiatsiya konsepsiyasi tuzildi."], ["2026", "FSA ta'sis etildi", "fsa.uz domeni olindi, birinchi a'zolar qabul qilindi."], ["2026", "Birinchi bozor tadqiqoti", "O'zbekiston franshiza bozori bo'yicha birinchi yillik tadqiqot chop etildi."], ["2026", "Standart v1.0 va reyting", "10 mezon va 100 ballik baholash tizimi e'lon qilindi, birinchi brendlar baholandi."], ["2027", "Kengayish", "Markaziy Osiyo bozorlari va xalqaro hamkorlik."]].map(([y, h, p], i) => (
            <div key={i}><b className="y">{y}</b><div><h3>{h}</h3><p>{p}</p></div></div>
          ))}
        </div>
      </div></section>
      <section className="band"><div className="w">
        <div className="sh"><h2>Rahbariyat va jamoa</h2></div>
        <div className="grid g4 team">
          <div><div className="av"><Image src="/jk.webp" alt="Jurabek Kulnazarov" fill sizes="300px" style={{ objectFit: "cover", objectPosition: "50% 18%" }} /></div><h3>Jurabek Kulnazarov</h3><p className="mut">Asoschi, rais · inFran asoschisi, IFA a&apos;zosi</p></div>
          {["Ijrochi direktor", "Standartlar bo'yicha ekspert", "Tadqiqotlar rahbari"].map((r) => (
            <div key={r}><div className="av">—</div><h3>{r}</h3><p className="mut">Ism va surat tez orada</p></div>
          ))}
        </div>
      </div></section>
      <section className="band dark"><div className="w grid g2" style={{ gap: "clamp(28px,5vw,80px)", alignItems: "center" }}>
        <div><div className="kick">Xalqaro aloqalar</div><h2>IFA bilan aloqa</h2><p className="lead">FSA asoschisi International Franchise Association (IFA) a&apos;zosi. Standartimiz xalqaro amaliyotga tayanadi va mahalliy bozorga moslashtirilgan.</p></div>
        <div className="kpis" style={{ background: "#2e2e2c", borderColor: "#2e2e2c" }}>
          <div className="kpi" style={{ background: "#1f1f1e" }}><b style={{ color: "var(--or)" }}>IFA</b><span>International Franchise Association</span></div>
          <div className="kpi" style={{ background: "#1f1f1e" }}><b>CA</b><span>Markaziy Osiyo uchun standart</span></div>
        </div>
      </div></section>
      <section className="band"><div className="w">
        <div className="sh"><h2>Hujjatlar</h2></div>
        <div className="grid g3 docs">
          {[["Ustav", "PDF"], ["Davlat ro'yxatidan o'tganlik guvohnomasi", "PDF"], ["Franshiza standarti v1.0", "PDF"]].map(([h, s]) => (
            <ApplyButton key={h} className="" source={`Hujjat: ${h}`} title={h} gate="doc" style={{ display: "flex", alignItems: "center", gap: 16, padding: "18px 20px", border: "1px solid var(--line)", borderRadius: 14, background: "var(--card)", color: "var(--ink)", font: "inherit", textAlign: "left", cursor: "pointer" }}>
              <span className="pdf">PDF</span><div><b>{h}</b><span style={{ display: "block", fontSize: 14, color: "var(--mut)" }}>{s}</span></div>
            </ApplyButton>
          ))}
        </div>
      </div></section>
    </>
  );
}
