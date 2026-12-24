import type { Metadata } from "next";
import { AboutPage } from "@/components/About";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "about"), description: tx(lang, "FSA — franshiza bozorida ishonch va shaffoflikni oshirish uchun tuzilgan mustaqil, notijorat assotsiatsiya. Biz franshizaga xalqaro darajadagi yagona ball beramiz."), alternates: alt(lang, `/about`) };
}

export default async function About({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <AboutPage lang={lang} />;
}
