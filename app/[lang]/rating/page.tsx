import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/Client";
import { Note, PageHead, TrnNotice } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: t(lang, "rating"),
    description: tx(lang, "Özbekiston franşizalarining mustaqil reytingi: 10 mezon, 100 ballik baholaş, investitsiya, qoplaniş muddati va sertifikat."),
    alternates: { canonical: `/${lang}/rating` },
  };
}

export default async function RatingPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "rating")} lead={tx(lang, "Har bir franşiza 10 mezon böyiça 100 ballik tizimda baholangan. Filtrlang, saralang va 3 tagaça franşizani yonma-yon soliştiring.")} />
      <section className="band">
        <div className="w">
          <Suspense><Catalog lang={lang} /></Suspense>
          <Note>{t(lang, "sample")}{tx(lang, ": brendlar va ballar şartli, haqiqiy reyting emas.")}</Note>
        </div>
      </section>
    </>
  );
}
