import { JsonLd } from "@/components/ui";
import { ResearchPage, type SectorStat } from "@/components/Research";
import { dl } from "@/lib/data";
import { SITE, type Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export function ResearchView({ lang }: { lang: Lang }) {
  const D = dl(lang);
  const R = D.RESEARCH;
  const title = `${tx(lang, "Oʻzbekiston franshiza bozori")} ${R.year}`;
  // sector figures computed from the brands in the FSA rating
  const stats: SectorStat[] = R.sectors.map(([n, share]) => {
    const fs = D.FRANCHISES.filter((f) => f.s === n);
    const avg = (k: (f: (typeof fs)[number]) => number) => (fs.length ? Math.round(fs.reduce((a, f) => a + k(f), 0) / fs.length) : 0);
    return { n, share, rated: fs.length, avg: avg((f) => f.sc), pay: avg((f) => f.pay), inv: avg((f) => f.inv[0]) };
  });
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Dataset", name: `${title} — ${tx(lang, "FSA tadqiqoti")}`, description: R.summary, creator: { "@type": "Organization", name: "FSA" }, temporalCoverage: String(R.year), url: `${SITE}/${lang}/research/${R.year}` }} />
      <ResearchPage lang={lang} R={R} stats={stats} />
    </>
  );
}
