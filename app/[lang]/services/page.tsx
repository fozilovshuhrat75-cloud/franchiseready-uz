import type { Metadata } from "next";
import { ServicesPage } from "@/components/Inner";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "services"), description: tx(lang, "Franshiza sertifikatlash, sertifikatni reyestrda bepul tekshirish, franchayzi uchun PDF chek-list, taʼlim va seminarlar."), alternates: alt(lang, `/services`) };
}

export default async function Services({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <ServicesPage lang={lang} />;
}
