import type { Metadata } from "next";
import { MembershipPage } from "@/components/Inner";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "membership"), description: tx(lang, "FSA aʼzolik turlari: franchayzor va franchayzi. Afzalliklar va qabul bosqichlari."), alternates: { canonical: `/${lang}/membership` } };
}

const TIERS: [string, string, string[], boolean][] = [
  ["Franchayzor", "Franshiza sotayotgan brendlar", ["Standart boʻyicha baholash", "Reytingda brend sahifasi", "Sertifikatlashda chegirma", "Yopiq seminarlar va tadqiqot"], false],
  ["Franchayzi", "Franshiza sotib olmoqchi boʻlganlar", ["Franshizalar boʻyicha chuqur tekshiruv", "Sertifikatlangan brendlar bilan uchrashuvlar", "Tadqiqotning toʻliq maʼlumotlari", "Shartnoma boʻyicha maslahat"], true],
];

export default async function Membership({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <MembershipPage lang={lang} />;
}
