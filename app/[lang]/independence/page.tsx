import type { Metadata } from "next";
import { WallsPage } from "@/components/Trust";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { alt } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "walls"), description: tx(lang, "FSA qanday qilib mustaqil qoladi: baholash va sotuvni ajratadigan ochiq qoidalar."), alternates: alt(lang, `/independence`) };
}

export default async function Page({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return <WallsPage lang={lang} />;
}
