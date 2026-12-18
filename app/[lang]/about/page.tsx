import type { Metadata } from "next";
import { AboutPage } from "@/components/About";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "about"), description: tx(lang, "FSA — franshiza bozorida ishonch va shaffoflikni oshirish uchun tuzilgan mustaqil assotsiatsiya. Missiya, tarix, rahbariyat, IFA bilan aloqa."), alternates: { canonical: `/${lang}/about` } };
}

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <AboutPage lang={lang} />;
}
