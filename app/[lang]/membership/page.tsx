import type { Metadata } from "next";
import { MembershipPage } from "@/components/Inner";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "membership"), description: tx(lang, "FSA aʼzolik turlari: françayzer, investor va hamkor. Afzalliklar va qabul bosqiçlari."), alternates: { canonical: `/${lang}/membership` } };
}

const TIERS: [string, string, string[], boolean][] = [
  ["Françayzer", "Franşiza sotayotgan brendlar", ["Standart böyiça baholaş", "Reytingda brend sahifasi", "Sertifikatlaşda çegirma", "Yopiq seminarlar va tadqiqot"], false],
  ["Investor", "Franşiza sotib olmoqçi bölganlar", ["Franşizalar böyiça çuqur tekşiruv", "Sertifikatlangan brendlar bilan uçraşuvlar", "Tadqiqotning töliq maʼlumotlari", "Şartnoma böyiça maslahat"], true],
  ["Hamkor", "Yuristlar, banklar, konsultantlar", ["Hamkorlar sahifasida köriniş", "Tadbirlarda iştirok va spikerlik", "Qöşma dasturlar", "Aʼzolarga tavsiya etiliş"], false],
];

export default async function Membership({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <MembershipPage lang={lang} />;
}
