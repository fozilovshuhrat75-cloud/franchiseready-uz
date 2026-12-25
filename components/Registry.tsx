"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import qrcode from "qrcode-generator";
import { type CertStatus, type Franchise, certStatus, dl } from "@/lib/data";
import { type Lang, SITE, fmtDate, t } from "@/lib/i18n";
import { useSeen } from "@/lib/seen";
import { tx } from "@/lib/tx";
import { ScoreNote } from "@/components/ui";
import "../app/fix23.css";

type V = React.CSSProperties & Record<`--${string}`, string | number>;

/* certificate number -> the address in its QR code */
export const verifyUrl = (no: string) => `${SITE}/verify/${encodeURIComponent(no)}`;

export function Qr({ text, label }: { text: string; label: string }) {
  const { d, n } = useMemo(() => {
    const q = qrcode(0, "M");
    q.addData(text);
    q.make();
    const n = q.getModuleCount();
    let d = "";
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x} ${y}h1v1h-1z`;
    return { d, n };
  }, [text]);
  return <svg className="rg-qr" viewBox={`-2 -2 ${n + 4} ${n + 4}`} role="img" aria-label={label} shapeRendering="crispEdges"><rect x={-2} y={-2} width={n + 4} height={n + 4} fill="#fff" /><path d={d} fill="#171717" /></svg>;
}

const STATUS: [CertStatus, string, string][] = [
  ["valid", "Amalda", "Sertifikat kuchda, brend FSA belgisini ishlatishi mumkin."],
  ["expired", "Muddati oʻtgan", "Sertifikat muddati tugagan, brend qayta baholashdan oʻtmagan."],
  ["paused", "Toʻxtatilgan", "Tekshiruv yoki kamchiliklar tuzatilguncha sertifikat vaqtincha kuchda emas."],
  ["revoked", "Bekor qilingan", "Sertifikat qaytarib olingan. Yozuv reyestrdan oʻchirilmaydi."],
];

function RegCard({ f, lang, today }: { f: Franchise; lang: Lang; today?: string }) {
  const st = certStatus(f, today);
  const label = STATUS.find((s) => s[0] === st)![1];
  return (
    <article className={`rg-card ${st}`}>
      <div className="rg-top"><span className="rg-no">{f.no}</span>{" "}<span className={`rg-st ${st}`}><i />{tx(lang, label)}</span></div>
      <div className="rg-id">
        <span className="rg-lg">{f.ini}</span>
        <div><h3>{f.n}</h3><small>{f.s} · {f.c}</small></div>
      </div>
      <div className="rg-row">
        <dl>
          <div><dt>{tx(lang, "Daraja")}</dt><dd>{f.g}</dd></div>
          <div><dt>{tx(lang, "Ball")}</dt><dd>{f.sc}<small>/100</small></dd></div>
          <div><dt>{tx(lang, "Berilgan")}</dt><dd>{fmtDate(lang, f.at)}</dd></div>
          <div><dt>{tx(lang, "Amal qiladi")}</dt><dd>{fmtDate(lang, f.to)}</dd></div>
        </dl>
        <Qr text={verifyUrl(f.no)} label={`QR: ${f.no}`} />
      </div>
      <ScoreNote lang={lang} date={f.at} />
      {st !== "revoked" && <Link className="lnk" href={`/${lang}/rating/${f.id}`}>{tx(lang, "Brend sahifasini ochish →")}</Link>}
    </article>
  );
}

export function RegistryPage({ lang }: { lang: Lang }) {
  const D = dl(lang);
  const all = D.REGISTRY;
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState("");
  const [today, setToday] = useState<string>();
  const res = useRef<HTMLDivElement>(null);
  const [sRef, sOn] = useSeen<HTMLDivElement>();

  /* ?q=... from the home search, or /verify/<number> from a QR code */
  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    const no = decodeURIComponent(location.pathname.split("/verify/")[1] ?? "").replace(/\/$/, "");
    const v = (no || new URLSearchParams(location.search).get("q") || "").trim().slice(0, 80);
    if (!v) return;
    setQ(v);
    setAsked(v);
    res.current?.scrollIntoView({ block: "center" });
  }, []);

  const go = (e: FormEvent) => {
    e.preventDefault();
    const v = q.trim();
    setAsked(v);
    history.replaceState(null, "", `/${lang}/verify${v ? `?q=${encodeURIComponent(v)}` : ""}`);
    res.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  };

  const k = asked.toLowerCase();
  const exact = all.filter((f) => f.no.toLowerCase() === k);
  const hits = !k ? all : exact.length ? exact : all.filter((f) => f.n.toLowerCase().includes(k) || f.no.toLowerCase().includes(k));

  return (
    <>
      <section className="cx ip-hero rg-hero">
        <div className="w ip-hg">
          <div className="ip-hin">
            <div className="kick">{t(lang, "verify")}</div>
            <h1>{tx(lang, "Sertifikat haqiqiymi?")} <em>{tx(lang, "Tekshiring.")}</em></h1>
            <p className="ip-lead">{tx(lang, "Brend nomi yoki sertifikat raqamini kiriting. Reyestr darajani, ballni, sanalarni va holatni koʻrsatadi. Bepul.")}</p>
            <form className="hc-form rg-form" role="search" onSubmit={go}>
              <label className="sr" htmlFor="rq">{tx(lang, "Brend nomi yoki sertifikat raqami")}</label>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.6-3.6" /></svg>
              <input id="rq" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx(lang, "Nomi yoki FSA-2026-0001")} autoComplete="off" spellCheck={false} />
              <button className="btn b1 arrow" type="submit">{tx(lang, "Tekshirish")}</button>
            </form>
          </div>
          <div className="ip-art rg-art" aria-hidden="true">
            <div className="rg-card shape">
              <span className="rg-smp">{tx(lang, "Namuna")}</span>
              <div className="rg-top"><span className="rg-no">FSA-2026-0000</span> <span className="rg-st valid"><i />{tx(lang, "Amalda")}</span></div>
              <div className="rg-id"><span className="rg-lg">F</span><div><h3>{tx(lang, "Brend nomi")}</h3><small>{tx(lang, "Reyestr kartasi shakli")}</small></div></div>
              <div className="rg-row">
                <dl>
                  <div><dt>{tx(lang, "Daraja")}</dt><dd>MOS-F</dd></div>
                  <div><dt>{tx(lang, "Ball")}</dt><dd>00<small>/100</small></dd></div>
                  <div><dt>{tx(lang, "Berilgan")}</dt><dd>{tx(lang, "sana")}</dd></div>
                  <div><dt>{tx(lang, "Amal qiladi")}</dt><dd>{tx(lang, "sana")}</dd></div>
                </dl>
                <Qr text={`${SITE}/verify`} label="QR" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ip-sec" id="natija">
        <div className="w" ref={res} aria-live="polite">
          {hits.length > 0 ? (
            <>
              <div className="ip-hd"><div className="kick">{tx(lang, "Reyestr")}</div><h2>{k ? tx(lang, "Topilgan sertifikatlar") : tx(lang, "Barcha sertifikatlar")}</h2></div>
              <div className="rg-list">{hits.map((f) => <RegCard key={f.no} f={f} lang={lang} today={today} />)}</div>
            </>
          ) : (
            <div className="rg-none">
              <div>
                {k ? (
                  <>
                    <span className="rg-k no">{tx(lang, "Topilmadi")}</span>
                    <h2>«{asked}» {tx(lang, "reyestrda yoʻq")}</h2>
                    <p>{tx(lang, "Demak, bu nom yoki raqamga FSA sertifikati berilmagan. Brend «bizda FSA sertifikati bor» desa, raqamini soʻrang va bizga yozing:")} <a href={`mailto:${D.CONTACT.cert}`}>{D.CONTACT.cert}</a></p>
                    {all.length === 0 && <p className="rg-soon">{tx(lang, "Birinchi sertifikatlar tez orada")}</p>}
                  </>
                ) : (
                  <>
                    <span className="rg-k">{tx(lang, "Ochiq reyestr")}</span>
                    <h2>{tx(lang, "Birinchi sertifikatlar tez orada")}</h2>
                    <p>{tx(lang, "Baholashdan oʻtib sertifikat olgan har bir brend shu yerda majburiy koʻrsatiladi. Sertifikat olmagan brendning natijasi ochiqlanmaydi.")}</p>
                  </>
                )}
              </div>
              <div className="rg-links">
                <Link className="pill pd" href={`/${lang}/standards`}>{tx(lang, "Baholash qanday oʻtadi")}<span aria-hidden="true">→</span></Link>
                <Link className="pill pl" href={`/${lang}/rating`}>{tx(lang, "Reyting haqida")}</Link>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="ip-sec ip-soft" id="holatlar">
        <div className="w">
          <div className="ip-hd"><div className="kick">{tx(lang, "Holatlar")}</div><h2>{tx(lang, "Sertifikatning 4 ta holati")}</h2></div>
          <div className={`rg-sts${sOn ? " on" : ""}`} ref={sRef}>
            {STATUS.map(([s, h, p], i) => (
              <div key={s} className={`rg-s ${s}`} style={{ "--d": i } as V}><span className={`rg-st ${s}`}><i />{tx(lang, h)}</span>{" "}<p>{tx(lang, p)}</p></div>
            ))}
          </div>
          <div className="rg-qrb">
            <Qr text={`${SITE}/verify`} label="QR: fsa.uz/verify" />
            <div>
              <h3>{tx(lang, "Har bir sertifikatda QR kod bor")}</h3>
              <p>{tx(lang, "Telefon kamerasini QR kodga tuting: reyestrdagi aynan shu sertifikat ochiladi.")}</p>
              <code>fsa.uz/verify/{tx(lang, "raqam")}</code>
            </div>
            <Link className="pill pd" href={`/${lang}/standards#bekor-qilish`}>{tx(lang, "Bekor qilish tartibi")}<span aria-hidden="true">→</span></Link>
          </div>
        </div>
      </section>
    </>
  );
}
