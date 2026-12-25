import Link from "next/link";
import { dl } from "@/lib/data";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import "../app/fix23.css";

/* ---------- Devor qoidalari: how FSA keeps judging apart from selling ---------- */
/* Only rules that FSA has already stated publicly. When the full approved list arrives, put it here. */
export const WALLS: [string, string, string[]][] = [
  ["Sotmaymiz", "FSA — hakam, sotuvchi emas.", [
    "FSA franshiza sotmaydi.",
    "FSA franchayzorga konsultatsiya bermaydi: model, qoʻllanma, narx siyosati va shartnoma tayyorlamaydi.",
    "FSA franchayziga «oling» yoki «olmang» demaydi.",
    "Kamchilik topilsa, faqat roʻyxat beriladi. Tuzatish rejasini FSA tuzmaydi.",
  ]],
  ["Mustaqil baholaymiz", "Ball faqat mezonlar boʻyicha qoʻyiladi.", [
    "Baholashni FSA reyestridagi mustaqil baholovchilar oʻtkazadi.",
    "inFran xodimlari baholamaydi.",
    "Toʻlov natijaga taʼsir qilmaydi.",
    "Baholash aʼzolik imtiyozi emas: aʼzolik bahoga taʼsir qilmaydi.",
  ]],
  ["Ochiq eʼlon qilamiz", "Natijani yashirib boʻlmaydi.", [
    "Mezonlar va ballar taqsimoti hammaga ochiq.",
    "Sertifikat olgan brend reyestrda majburiy koʻrsatiladi.",
    "Bekor qilingan sertifikat reyestrdan oʻchirilmaydi.",
    "Sertifikat olmagan brendning natijasi ochiqlanmaydi.",
  ]],
  ["Boshqaruvni ajratamiz", "Qarorlar bir kishining qoʻlida emas.", [
    "FSA faoliyatini ijrochi direktor boshqaradi.",
    "Kengash raisi va aʼzolari franchayzorlar orasidan saylanadi.",
    "MOS-F standartlari boʻyicha qarorlarni standart kengashlari qabul qiladi.",
  ]],
];

export function WallsPage({ lang }: { lang: Lang }) {
  let n = 0;
  return (
    <>
      <section className="cx ip-hero ip-hs">
        <div className="w"><div className="ip-hin tr-hin">
          <div className="kick">{tx(lang, "Mustaqillik")}</div>
          <h1>{tx(lang, "Baholash va sotuv orasida")} <em>{tx(lang, "devor bor.")}</em></h1>
          <p className="ip-lead">{tx(lang, "FSA — notijorat assotsiatsiya. Biz baholaymiz, lekin maslahat bermaymiz va franshiza sotmaymiz. Baholashni FSA reyestridagi mustaqil baholovchilar oʻtkazadi. Toʻlov natijaga taʼsir qilmaydi.")}</p>
        </div></div>
      </section>
      <section className="ip-sec">
        <div className="w">
          <div className="ip-hd"><div className="kick">{t(lang, "walls")}</div><h2>{tx(lang, "Biz amal qiladigan qoidalar")}</h2></div>
          <div className="tr-walls">
            {WALLS.map(([h, p, l], i) => (
              <article key={h} className={`tr-w k${i}`}>
                <h3>{tx(lang, h)}</h3><p>{tx(lang, p)}</p>
                <ol>{l.map((x) => <li key={x}><b>{++n}</b>{" "}<span>{tx(lang, x)}</span></li>)}</ol>
              </article>
            ))}
          </div>
          <TrustFoot lang={lang} href="/ethics" label={t(lang, "ethics")} />
        </div>
      </section>
    </>
  );
}

/* ---------- Etika kodeksi v0.1 (draft until the lawyer's review) ---------- */
export const ETHICS: [string, string][] = [
  ["Halollik", "Aʼzolar, baholovchilar va xodimlar faqat isbotlanadigan maʼlumot beradi. Soxta hujjat va boʻrttirilgan vaʼda qabul qilinmaydi."],
  ["Mustaqillik", "Baholovchi natijaga taʼsir qiladigan bosim, sovgʻa yoki vaʼdani qabul qilmaydi."],
  ["Manfaatlar toʻqnashuvi", "Baholovchi brend bilan ish, qarindoshlik yoki moliyaviy aloqasi boʻlsa, buni oldindan aytadi va shu brendni baholamaydi."],
  ["Oshkoralik", "Franchayzor franchayziga xarajat, toʻlov va xavflar haqida shartnomadan oldin toʻliq va tushunarli maʼlumot beradi."],
  ["Adolatli munosabat", "Shartnomada ikkala tomonning huquq va majburiyatlari aniq yoziladi. Franchayzining savoli javobsiz qoldirilmaydi."],
  ["Maxfiylik", "Baholash uchun berilgan hujjat va raqamlar faqat baholashda ishlatiladi. Sertifikat olmagan brendning natijasi ochiqlanmaydi."],
  ["Belgidan toʻgʻri foydalanish", "FSA belgisi va MOS-F darajasi faqat amaldagi sertifikat bilan, reyestrdagi holatga mos ishlatiladi."],
  ["Murojaat va javobgarlik", "Kodeks buzilsa, har kim FSA ga yozishi mumkin. Buzilish tasdiqlansa, aʼzolik yoki sertifikat toʻxtatilishi mumkin."],
];

export function EthicsPage({ lang }: { lang: Lang }) {
  return (
    <>
      <section className="cx ip-hero ip-hs">
        <div className="w"><div className="ip-hin tr-hin">
          <div className="kick">{t(lang, "ethics")} · v0.1</div>
          <h1>{tx(lang, "Ishonch")} <em>{tx(lang, "qoidadan boshlanadi.")}</em></h1>
          <p className="ip-lead">{tx(lang, "Kodeks FSA aʼzolari, mustaqil baholovchilar va FSA xodimlari uchun bir xil amal qiladi.")}</p>
        </div></div>
      </section>
      <section className="ip-sec">
        <div className="w">
          <p className="tr-draft"><b>{tx(lang, "Loyiha, v0.1.")}</b> {tx(lang, "Yakuniy matn yurist koʻrigidan keyin tasdiqlanadi va shu sahifada eʼlon qilinadi.")}</p>
          <div className="ip-hd"><div className="kick">{tx(lang, "Tamoyillar")}</div><h2>{tx(lang, "8 ta tamoyil")}</h2></div>
          <ol className="tr-eth">
            {ETHICS.map(([h, p], i) => <li key={h}><i>{String(i + 1).padStart(2, "0")}</i><div><h3>{tx(lang, h)}</h3><p>{tx(lang, p)}</p></div></li>)}
          </ol>
          <TrustFoot lang={lang} href="/independence" label={t(lang, "walls")} />
        </div>
      </section>
    </>
  );
}

function TrustFoot({ lang, href, label }: { lang: Lang; href: string; label: string }) {
  const m = dl(lang).CONTACT.email;
  return (
    <div className="tr-foot">
      <div><b>{tx(lang, "Qoida buzilganini koʻrdingizmi?")}</b>{" "}<p>{tx(lang, "Bizga yozing:")} <a href={`mailto:${m}`}>{m}</a></p></div>
      <Link className="pill pd" href={`/${lang}${href}`}>{label}{" "}<span aria-hidden="true">→</span></Link>
    </div>
  );
}
