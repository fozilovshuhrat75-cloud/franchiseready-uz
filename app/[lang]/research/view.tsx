import { JsonLd } from "@/components/ui";
import { ResearchPage } from "@/components/Research";
import { dl } from "@/lib/data";
import { SITE, type Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export function ResearchView({ lang }: { lang: Lang }) {
  const D = dl(lang);
  const R = D.RESEARCH;
  const title = `${tx(lang, "Oʻzbekiston franshiza bozori")} ${R.year}`;
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Dataset", name: `${title} — ${tx(lang, "FSA tadqiqoti")}`, description: R.summary, creator: { "@type": "Organization", name: "FSA" }, temporalCoverage: String(R.year), url: `${SITE}/${lang}/research/${R.year}` }} />
      <ResearchPage lang={lang} R={R} />
    </>
  );
}
