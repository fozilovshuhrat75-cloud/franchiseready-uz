import type { Metadata } from "next";
import { ApplyButton } from "@/components/Apply";
import { Icon, PageHead, TrnNotice } from "@/components/ui";
import { SERVICES } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "services"), description: "Franshiza sertifikatlash, audit, konsultatsiya, investorlar uchun tekshiruv va ta'lim.", alternates: { canonical: `/${lang}/services` } };
}

export default async function Services({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "services")} lead="Sertifikatlash, audit, konsultatsiya, investorlar uchun tekshiruv va ta'lim — hammasi FSA standarti asosida." />
      <section className="band"><div className="w">
        {SERVICES.map((s) => (
          <div className="svc" id={s.id} key={s.id}>
            <div><Icon k={s.icon} /><h3>{s.t}</h3></div>
            <div><p className="mut">{s.d}</p>
              <dl><div><dt>Kimga</dt><dd>{s.who}</dd></div><div><dt>Natija</dt><dd>{s.res}</dd></div><div><dt>Muddat</dt><dd>{s.time}</dd></div></dl></div>
            <ApplyButton className="btn b3" source={`Xizmat: ${s.t}`} title={s.t}>{t(lang, "apply")}</ApplyButton>
          </div>
        ))}
      </div></section>
      <section className="fcta band"><div className="w"><h2>Qaysi xizmat kerakligini bilmaysizmi?</h2>
        <ApplyButton className="btn b3 arrow" source="Xizmatlar — maslahat">{t(lang, "apply")}</ApplyButton></div></section>
    </>
  );
}
