import type { Metadata } from "next";
import { ContactPage } from "@/components/Inner";
import { TELEGRAM_LIVE, dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "contact"), description: `${tx(lang, "FSA bilan bogʻlanish:")} ${dl(lang).CONTACT.phone}, ${dl(lang).CONTACT.email}${TELEGRAM_LIVE ? `, Telegram ${dl(lang).CONTACT.telegram}` : ""}.`, alternates: alt(lang, `/contact`) };
}

export default async function Contact({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <ContactPage lang={lang} />;
}
