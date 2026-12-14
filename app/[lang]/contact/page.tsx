import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { Note, PageHead, TrnNotice } from "@/components/ui";
import { dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "contact"), description: `${tx(lang, "FSA bilan boğlaniş:")} ${dl(lang).CONTACT.phone}, ${dl(lang).CONTACT.email}, Telegram ${dl(lang).CONTACT.telegram}.`, alternates: { canonical: `/${lang}/contact` } };
}

export default async function Contact({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "contact")} lead={tx(lang, "Savolingiz bölsa — qönğiroq qiling, Telegramga yozing yoki formani töldiring.")} />
      <section className="band"><div className="w ct">
        <div>
          <dl className="cl-list" style={{ margin: 0 }}>
            <div><dt>{tx(lang, "Telefon")}</dt><dd><a href={dl(lang).CONTACT.phoneHref}>{dl(lang).CONTACT.phone}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${dl(lang).CONTACT.email}`}>{dl(lang).CONTACT.email}</a></dd></div>
            <div><dt>Telegram</dt><dd><a href={dl(lang).CONTACT.telegramHref}>{dl(lang).CONTACT.telegram}</a></dd></div>
            <div><dt>{tx(lang, "Manzil")}</dt><dd>{t(lang, "addr")}</dd></div>
            <div><dt>{tx(lang, "Iş vaqti")}</dt><dd>{dl(lang).CONTACT.hours}</dd></div>
          </dl>
          <Note>{t(lang, "sample")} {tx(lang, "— kontaktlar buyurtmaçidan olinadi.")}</Note>
        </div>
        <div className="map"><div><div className="pin" /><h3>{tx(lang, "Xarita")}</h3><p className="mut" style={{ marginInline: "auto" }}>{tx(lang, "Manzil tasdiqlangaç Yandex Kartalar xaritasi şu yerga joylanadi.")}</p>
          <div className="btns" style={{ justifyContent: "center" }}><a className="btn b3" href="https://yandex.uz/maps/" target="_blank" rel="noopener noreferrer">{tx(lang, "Yandex Kartalar")}</a><a className="btn b2" href="https://maps.google.com/" target="_blank" rel="noopener noreferrer">Google Maps</a></div></div></div>
      </div></section>
      <section className="band soft"><div className="w formwrap"><div><h2>{tx(lang, "Murojaat yuboriş")}</h2><p className="lead">{tx(lang, "1 iş kunida javob beramiz.")}</p></div><div className="fbox"><LeadForm lang={lang} source={tx(lang, "Aloqa")} /></div></div></section>
    </>
  );
}
