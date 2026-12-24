import type { Metadata } from "next";
import Link from "next/link";
import { NEWS_LIVE, TELEGRAM_LIVE, dl } from "@/lib/data";
import { NewsHub } from "@/components/News";
import { Note, Words } from "@/components/ui";
import { type Lang, fmtDate, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "news"), description: tx(lang, "FSA yangiliklari, franshiza bozori boʻyicha maqolalar va tadbirlar."), alternates: alt(lang, `/news`), ...(NEWS_LIVE ? {} : { robots: { index: false, follow: true } }) };
}

export default async function News({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  const built = new Date(Date.now() + 5 * 36e5).toISOString().slice(0, 10);
  if (!NEWS_LIVE) {
    const C = dl(lang).CONTACT;
    return (
      <section className="ph-h nw-h nw-soon"><div className="w">
        <h1 aria-label={t(lang, "news")}><Words text={t(lang, "news")} /></h1>
        <p className="lead" style={{ maxWidth: "60ch" }}>{tx(lang, TELEGRAM_LIVE ? "FSA yangiliklari, maqolalar va tadbirlar tez orada shu yerda chiqadi. Hozircha yangiliklarni Telegram va Instagramda kuzating." : "FSA yangiliklari, maqolalar va tadbirlar tez orada shu yerda chiqadi. Hozircha yangiliklarni Instagramda kuzating.")}</p>
        <div className="nw-soon-b">
          {TELEGRAM_LIVE && <a className="btn b1 arrow" href={C.telegramHref} target="_blank" rel="noopener noreferrer">Telegram {C.telegram}</a>}
          <a className={TELEGRAM_LIVE ? "btn b2" : "btn b1 arrow"} href={C.instagramHref} target="_blank" rel="noopener noreferrer">Instagram {C.instagram}</a>
          <Link className="btn b2" href={`/${lang}/research`}>{t(lang, "research")}</Link>
        </div>
      </div></section>
    );
  }
  return (
    <>
      <section className="ph-h nw-h"><div className="w">
        <h1 aria-label={t(lang, "news")}><Words text={t(lang, "news")} /></h1>
        <p className="lead" style={{ maxWidth: "60ch" }}>{tx(lang, "Franshiza bozori, reyting yangilanishlari, franchayzi va franchayzorlar uchun maqolalar.")}</p>
        <span className="nw-date">{tx(lang, "Yangilandi")}: {fmtDate(lang, built)}</span>
      </div></section>
      <section className="band nw-band"><div className="w"><NewsHub lang={lang} built={built} /><Note>{t(lang, "sample")}</Note></div></section>
    </>
  );
}
