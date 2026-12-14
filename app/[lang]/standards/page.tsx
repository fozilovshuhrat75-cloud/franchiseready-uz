import type { Metadata } from "next";
import { StandardsPage } from "@/components/Standards";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "standards"), description: tx(lang, "FSA franşiza standarti: 10 ta oçiq mezon, 100 ballik baholaş tizimi va natija darajalari."), alternates: { canonical: `/${lang}/standards` } };
}

export default async function Standards({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <StandardsPage lang={lang} />;
}
