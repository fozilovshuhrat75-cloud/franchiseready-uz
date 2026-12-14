import type { Metadata } from "next";
import { Suspense } from "react";
import { Catalog } from "@/components/Client";
import { Note, PageHead, TrnNotice } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    title: t(lang, "rating"),
    description: "O'zbekiston franshizalarining mustaqil reytingi: 10 mezon, 100 ballik baholash, investitsiya, qoplanish muddati va sertifikat.",
    alternates: { canonical: `/${lang}/rating` },
  };
}

export default async function RatingPage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "rating")} lead="Har bir franshiza 10 mezon bo'yicha 100 ballik tizimda baholangan. Filtrlang, saralang va 3 tagacha franshizani yonma-yon solishtiring." />
      <section className="band">
        <div className="w">
          <Suspense><Catalog lang={lang} /></Suspense>
          <Note>{t(lang, "sample")}: brendlar va ballar shartli, haqiqiy reyting emas.</Note>
        </div>
      </section>
    </>
  );
}
