import Link from "next/link";
import { ApplyButton } from "@/components/Apply";
import { CopyBox, Share } from "@/components/Client";
import { Crumb, Deco, JsonLd, Note, TrnNotice } from "@/components/ui";
import { dl } from "@/lib/data";
import { SITE, type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

const COLORS = ["#FF5200", "#171717", "#8a8a85", "#d4d4cf"];

export function ResearchView({ lang }: { lang: Lang }) {
  const R = dl(lang).RESEARCH;
  const y = R.year;
  const title = `${tx(lang, "Özbekiston franşiza bozori")} ${y}`;
  let acc = 0;
  const conic = R.branches.map(([, v], i) => { const s = acc; acc += v; return `${COLORS[i]} ${s}% ${acc}%`; }).join(",");
  const maxY = Math.max(...R.years.map((x) => x[1]));
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Dataset", name: `${title} — ${tx(lang, "FSA tadqiqoti")}`, description: R.summary, creator: { "@type": "Organization", name: "FSA" }, temporalCoverage: String(y), url: `${SITE}/${lang}/research/${y}` }} />
      <TrnNotice lang={lang} />
      <section className="ph-h"><Deco />
        <div className="w">
          <Crumb lang={lang} trail={[[t(lang, "research"), "/research"], [String(y)]]} />
          <div className="kick">{tx(lang, "FSA tadqiqoti")} · {y}</div>
          <h1 style={{ maxWidth: "20ch" }}>{title}</h1>
          <p className="lead">{R.summary}</p>
          <div className="btns" style={{ marginTop: 26 }}>
            <ApplyButton source={`Tadqiqot PDF ${y}`} title={`${title} — PDF`} gate="tadqiqot">{t(lang, "dlPdf")}</ApplyButton>
            <a className="btn b2" href="#cite">{tx(lang, "Iqtibos keltiriş")}</a>
          </div>
          <Note>{t(lang, "sample")}{tx(lang, ": raqamlar va grafiklar tadqiqot PDFʼidan admin panel orqali kiritiladi.")}</Note>
        </div>
      </section>
      <section className="band"><div className="w">
        <div className="kpis" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(220px,100%),1fr))" }}>
          {R.kpis.map(([v, l, h]) => <div key={l} className={`kpi${h ? " hl" : ""}`}><b>{v}</b><span>{l}</span></div>)}
        </div>
      </div></section>
      <section className="band soft"><div className="w grid g2">
        <div className="chart"><h3>{tx(lang, "Ovqatlaniş sohasi bozorning deyarli 40% ini egallaydi")}</h3><p className="sub">{tx(lang, "Franşiza brendlari sohalar böyiça, %")}</p>
          <div className="bars">{R.sectors.map(([n, v], i) => <div key={n} className={`bar${i === 0 ? " top" : ""}`}><span>{n}</span><span className="t"><i style={{ width: `${(v / 40) * 100}%` }} /></span><b>{v}%</b></div>)}</div></div>
        <div className="chart"><h3>{tx(lang, "Brendlarning uçdan bir qismi hali bitta nuqtada")}</h3><p className="sub">{tx(lang, "Brendlar nuqtalar soni böyiça, %")}</p>
          <div className="donut">
            <div className="d" style={{ background: `conic-gradient(${conic})` }}><span><div>64%<small>{tx(lang, "2+ nuqta")}</small></div></span></div>
            <div className="lg">{R.branches.map(([n, v], i) => <div key={n}><i style={{ background: COLORS[i] }} /><span>{n}</span><b>{v}%</b></div>)}</div>
          </div></div>
        <div className="chart" style={{ gridColumn: "1/-1" }}><h3>{tx(lang, "Brendlar soni 5 yilda 2 barobardan köproq oşdi")}</h3><p className="sub">{tx(lang, "Faol franşiza brendlari soni, yillar böyiça")}</p>
          <div className="cols">{R.years.map(([yy, v], i) => <div key={yy} className={i === R.years.length - 1 ? "top" : ""}><b>{v}</b><i style={{ height: `${(v / maxY) * 80}%` }} /></div>)}</div>
          <div className="cl">{R.years.map(([yy]) => <span key={yy}>{yy}</span>)}</div></div>
      </div></section>
      <section className="band" id="cite"><div className="w grid g2" style={{ gap: "clamp(28px,5vw,80px)" }}>
        <div><h2>{tx(lang, "OAV va bloggerlar uçun")}</h2><p className="mut">{tx(lang, "Raqamlardan foydalanganda manbani körsating.")}</p>
          <CopyBox lang={lang} text={`${tx(lang, "Manba: FSA, Özbekiston franşiza bozori tadqiqoti,")} ${y}`} />
          <div style={{ marginTop: 16 }}><Share title={`${title} — FSA`} path={`/${lang}/research/${y}`} /></div></div>
        <div className="arch"><h2>{tx(lang, "Yillar arxivi")}</h2>
          <Link href={`/${lang}/research/2026`}>{tx(lang, `Özbekiston franşiza bozori 2026`)} <span>{{ uz: "joriy", ru: "текущий", en: "current" }[lang]} · PDF</span></Link>
          <Note>{tx(lang, "Yillarni soliştiriş grafigi — 2-bosqiç.")}</Note></div>
      </div></section>
    </>
  );
}
