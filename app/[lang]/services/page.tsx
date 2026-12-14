import type { Metadata } from "next";
import { ApplyButton } from "@/components/Apply";
import { Icon, PageHead, TrnNotice } from "@/components/ui";
import { dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "services"), description: tx(lang, "Franşiza sertifikatlaş, audit, konsultatsiya, investorlar uçun tekşiruv va taʼlim."), alternates: { canonical: `/${lang}/services` } };
}

export default async function Services({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "services")} lead={tx(lang, "Sertifikatlaş, audit, konsultatsiya, investorlar uçun tekşiruv va taʼlim — hammasi FSA standarti asosida.")} />
      <section className="band"><div className="w">
        {dl(lang).SERVICES.map((s) => (
          <div className="svc" id={s.id} key={s.id}>
            <div><Icon k={s.icon} /><h3>{s.t}</h3></div>
            <div><p className="mut">{s.d}</p>
              <dl><div><dt>{tx(lang, "Kimga")}</dt><dd>{s.who}</dd></div><div><dt>{tx(lang, "Natija")}</dt><dd>{s.res}</dd></div><div><dt>{tx(lang, "Muddat")}</dt><dd>{s.time}</dd></div></dl></div>
            <ApplyButton className="btn b3" source={`Xizmat: ${s.t}`} title={s.t}>{t(lang, "apply")}</ApplyButton>
          </div>
        ))}
      </div></section>
      <section className="fcta band"><div className="w"><h2>{tx(lang, "Qaysi xizmat kerakligini bilmaysizmi?")}</h2>
        <ApplyButton className="btn b3 arrow" source={tx(lang, "Xizmatlar — maslahat")}>{t(lang, "apply")}</ApplyButton></div></section>
    </>
  );
}
