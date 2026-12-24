import type { Metadata } from "next";
import Link from "next/link";
import { Tri } from "@/components/Logo";
import { TELEGRAM_LIVE, dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: tx(lang, "Rahmat"), robots: { index: false } };
}

export default async function Thanks({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <section className="band"><div className="w" style={{ maxWidth: 820, textAlign: "center" }}>
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 22 }}><Tri size={84} /></div>
      <h1>{t(lang, "thanks")}</h1>
      <p className="lead" style={{ marginInline: "auto" }}>{TELEGRAM_LIVE ? <>{tx(lang, "Menejerimiz 1 ish kunida bogʻlanadi. Shoshilinch boʻlsa, Telegramga yozing:")} {dl(lang).CONTACT.telegram}</> : <>{tx(lang, "Menejerimiz 1 ish kunida bogʻlanadi. Shoshilinch boʻlsa, qoʻngʻiroq qiling:")} <a className="nowrap" href={dl(lang).CONTACT.phoneHref}>{dl(lang).CONTACT.phone}</a></>}</p>
      <div className="btns" style={{ justifyContent: "center", marginTop: 26 }}>
        <Link className="btn b3" href={`/${lang}`}>{t(lang, "back")}</Link>
        <Link className="btn b2" href={`/${lang}/rating`}>{t(lang, "rating")}</Link>
      </div>
    </div></section>
  );
}
