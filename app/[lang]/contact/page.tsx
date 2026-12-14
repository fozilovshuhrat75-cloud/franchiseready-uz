import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { Note, PageHead, TrnNotice } from "@/components/ui";
import { CONTACT } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "contact"), description: `FSA bilan bog'lanish: ${CONTACT.phone}, ${CONTACT.email}, Telegram ${CONTACT.telegram}.`, alternates: { canonical: `/${lang}/contact` } };
}

export default async function Contact({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "contact")} lead="Savolingiz bo'lsa — qo'ng'iroq qiling, Telegramga yozing yoki formani to'ldiring." />
      <section className="band"><div className="w ct">
        <div>
          <dl className="cl-list" style={{ margin: 0 }}>
            <div><dt>Telefon</dt><dd><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
            <div><dt>Telegram</dt><dd><a href={CONTACT.telegramHref}>{CONTACT.telegram}</a></dd></div>
            <div><dt>Manzil</dt><dd>{t(lang, "addr")}</dd></div>
            <div><dt>Ish vaqti</dt><dd>{CONTACT.hours}</dd></div>
          </dl>
          <Note>{t(lang, "sample")} — kontaktlar buyurtmachidan olinadi.</Note>
        </div>
        <div className="map"><div><div className="pin" /><h3>Xarita</h3><p className="mut" style={{ marginInline: "auto" }}>Manzil tasdiqlangach Yandex Kartalar xaritasi shu yerga joylanadi.</p>
          <div className="btns" style={{ justifyContent: "center" }}><a className="btn b3" href="https://yandex.uz/maps/" target="_blank" rel="noopener noreferrer">Yandex Kartalar</a><a className="btn b2" href="https://maps.google.com/" target="_blank" rel="noopener noreferrer">Google Maps</a></div></div></div>
      </div></section>
      <section className="band soft"><div className="w formwrap"><div><h2>Murojaat yuborish</h2><p className="lead">1 ish kunida javob beramiz.</p></div><div className="fbox"><LeadForm lang={lang} source="Aloqa" /></div></div></section>
    </>
  );
}
