import type { Metadata } from "next";
import { CompareTable } from "@/components/Compare";
import { Note, PageHead } from "@/components/ui";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "compare"), robots: { index: false }, alternates: { canonical: `/${lang}/compare` } };
}

export default async function ComparePage({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <PageHead lang={lang} title={t(lang, "compare")} lead="Eng yaxshi ko'rsatkich to'q sariq rangda belgilangan." trail={[[t(lang, "rating"), "/rating"], [t(lang, "compare")]]} />
      <section className="band">
        <div className="w">
          <CompareTable lang={lang} />
          <Note>{t(lang, "sample")}</Note>
        </div>
      </section>
    </>
  );
}
