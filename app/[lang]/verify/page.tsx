import type { Metadata } from "next";
import { RegistryPage } from "@/components/Registry";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "verify"), description: tx(lang, "Brend nomi yoki sertifikat raqami boʻyicha FSA sertifikatini bepul tekshiring: daraja, ball, sana va holat."), alternates: alt(lang, `/verify`) };
}

export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <RegistryPage lang={lang} />;
}
