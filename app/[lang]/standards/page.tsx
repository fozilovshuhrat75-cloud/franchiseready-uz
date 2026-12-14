import type { Metadata } from "next";
import { ApplyButton } from "@/components/Apply";
import { Icon, PageHead, TrnNotice } from "@/components/ui";
import { CRIT, LEVELS } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: Lang }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: t(lang, "standards"), description: "FSA franşiza standarti: 10 ta oçiq mezon, 100 ballik baholaş tizimi va natija darajalari.", alternates: { canonical: `/${lang}/standards` } };
}

export default async function Standards({ params }: { params: Promise<{ lang: Lang }> }) {
  const { lang } = await params;
  return (
    <>
      <TrnNotice lang={lang} />
      <PageHead lang={lang} title={t(lang, "standards")} lead="Franşizani baholaş uçun 10 ta oçiq mezon va 100 ballik tizim. Françayzer özini tekşiradi, investor esa nimaga qaraş kerakligini biladi." />
      <section className="band">
        <div className="w grid g3">
          {[["chart", "Nima uçun kerak", "Bozorda franşiza sifati turliça. Standart «yaxşi franşiza» nima ekanini ölçanadigan qiladi."], ["cert", "Françayzerga", "Sifatni mustaqil tasdiqlaş, işonç va sotuvni tezlaştiriş."], ["search", "Investorga", "Sotib olişdan oldin aniq savollar röyxati va xavflarni köriş."]].map(([ic, h, p]) => (
            <div key={h} className="card"><Icon k={ic} /><h3>{h}</h3><p style={{ margin: 0 }}>{p}</p></div>
          ))}
        </div>
      </section>
      <section className="band" style={{ paddingTop: 0 }}>
        <div className="w">
          <div className="sh"><h2>Mezonlar</h2><p className="mut">Jami 100 ball · har bir mezon vazni körsatilgan</p></div>
          <div className="acc">
            {CRIT.map((c, i) => (
              <details key={i} open={i === 0}>
                <summary><span className="n">{i + 1}</span><span>{c.t}</span><span className="wt">{c.w} ball</span><span className="pl" aria-hidden="true" /></summary>
                <div className="body"><p className="mut" style={{ margin: 0 }}>{c.d}</p><ul>{c.l.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="band soft">
        <div className="w grid g2" style={{ gap: "clamp(28px,5vw,80px)" }}>
          <div><h2>Ballar taqsimoti</h2><p className="mut">Eng katta vazn — model isboti va moliyaviy şaffoflikda: investor uçun eng muhim xavflar şu yerda.</p></div>
          <div className="bars">
            {CRIT.map((c) => (<div key={c.t} className={`bar${c.w >= 15 ? " top" : ""}`}><span>{c.t}</span><span className="t"><i style={{ width: `${(c.w / 15) * 100}%` }} /></span><b>{c.w}</b></div>))}
          </div>
        </div>
      </section>
      <section className="band">
        <div className="w">
          <div className="sh"><h2>Baholaş natijalari</h2></div>
          <div className="lv">{LEVELS.map((l) => (<div key={l.g}><b>{l.g}</b><span className="rg">{l.n} · {l.r}</span><p>{l.d}</p></div>))}</div>
          <div className="tbl" style={{ marginTop: 28 }}>
            <table><thead><tr><th>Daraja</th><th>Ball</th><th>Natija</th><th>Sertifikat muddati</th></tr></thead>
              <tbody>{LEVELS.map((l, i) => (<tr key={l.g}><td><b>{l.g} — {l.n}</b></td><td>{l.r}</td><td>{i < 3 ? "Sertifikat beriladi" : "Berilmaydi"}</td><td>{l.term}</td></tr>))}</tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="fcta band">
        <div className="w">
          <div><h2>Standartning töliq matni</h2><p style={{ margin: "10px 0 0" }}>PDF · v1.0, 2026</p></div>
          <ApplyButton className="btn b3" source="Standart PDF" title="Franşiza standarti v1.0" gate="standart">{t(lang, "dlPdf")}</ApplyButton>
        </div>
      </section>
    </>
  );
}
