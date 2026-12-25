import type { Metadata } from "next";
import { EthicsPage } from "@/components/Trust";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "ethics"), description: tx(lang, "Kodeks FSA aʼzolari, mustaqil baholovchilar va FSA xodimlari uchun bir xil amal qiladi."), alternates: alt(lang, `/ethics`), robots: { index: false } /* draft until the lawyer's review */ };
}

export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <EthicsPage lang={lang} />;
}
