"use client";

import Link from "next/link";
import { SHEETS, type SheetName } from "@/lib/sheets";
import { useRouter } from "next/navigation";
import { useId, useState, type FormEvent } from "react";
import { dl } from "@/lib/data";
import { sendViaFormSubmit } from "@/lib/mailbox";
import { type Lang, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export function maskPhone(v: string) {
  let d = v.replace(/\D/g, "");
  if (d.startsWith("998")) d = d.slice(3);
  d = d.slice(0, 9);
  let o = "+998";
  if (d.length) o += " (" + d.slice(0, 2);
  if (d.length >= 2) o += ")";
  if (d.length > 2) o += " " + d.slice(2, 5);
  if (d.length > 5) o += "-" + d.slice(5, 7);
  if (d.length > 7) o += "-" + d.slice(7, 9);
  return o;
}

type Variant = "lead" | "membership" | "gate" | "quiz";

function utm() {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  const o: Record<string, string> = {};
  ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].forEach((k) => {
    const v = p.get(k);
    if (v) o[k] = v;
  });
  return o;
}

export function LeadForm({ lang, source, sheet, variant = "lead", submitLabel, onDone }: { lang: Lang; source: string; sheet?: SheetName; variant?: Variant; submitLabel?: string; onDone?: () => void }) {
  const uid = useId();
  const router = useRouter();
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [phone, setPhone] = useState("");
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState(false);
  const id = (n: string) => `${uid}-${n}`;
  const short = variant === "gate" || variant === "quiz";
  const member = variant === "membership";

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const er: Record<string, string> = {};
    const need = ["name", "phone", ...(member ? ["company", "email", "sector"] : [])];
    need.forEach((k) => { if (!String(data[k] || "").trim()) er[k] = t(lang, "req"); });
    if (data.phone && data.phone.replace(/\D/g, "").length !== 12) er.phone = t(lang, "badPhone");
    if (member && data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) er.email = t(lang, "badMail");
    setErrs(er);
    if (Object.keys(er).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(er)[0]}"]`);
      first?.focus();
      return;
    }
    setBusy(true);
    setFail(false);
    try {
      const payload = { ...data, form: source, sheet: sheet || SHEETS.other, page: window.location.pathname, lang, ...utm() };
      const r = await fetch("/api/lead", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const res = (await r.json().catch(() => ({}))) as { delivered?: boolean };
      /* if the server could not mail it (no SMTP set), send it to the FSA mailbox from the browser */
      const mailed = res.delivered || (await sendViaFormSubmit(payload));
      if (!mailed && !r.ok) throw new Error(String(r.status));
      if (!mailed) throw new Error("delivery");
      if (onDone) onDone();
      else router.push(`/${lang}/thanks`);
    } catch {
      setFail(true);
    } finally {
      setBusy(false);
    }
  }

  const F = ({ n, label, type = "text", req = true, full = false }: { n: string; label: string; type?: string; req?: boolean; full?: boolean }) => (
    <div key={n} className={`fl${errs[n] ? " err" : ""}${full ? " full" : ""}`}>
      <label htmlFor={id(n)}>{label}{req &&  <i className="must">{t(lang, "must")}</i>}</label>
      {type === "textarea" ? (
        <textarea id={id(n)} name={n} />
      ) : (
        <input id={id(n)} name={n} type={type} autoComplete={n === "name" ? "name" : n === "email" ? "email" : n === "company" ? "organization" : undefined} aria-invalid={!!errs[n]} />
      )}
      <div className="em" role="alert">{errs[n]}</div>
    </div>
  );

  return (
    <form className="f" noValidate onSubmit={submit}>
      {member && F({ n: "company", label: tx(lang, "Kompaniya nomi"), full: true })}
      {F({ n: "name", label: t(lang, "name") })}
      <div className={`fl${errs.phone ? " err" : ""}`}>
        <label htmlFor={id("phone")}>{t(lang, "phone")} <i className="must">{t(lang, "must")}</i></label>
        <input
          id={id("phone")} name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+998 (__) ___-__-__"
          value={phone} aria-invalid={!!errs.phone}
          onFocus={() => { if (!phone) setPhone("+998 "); }}
          onBlur={() => { if (phone.replace(/\D/g, "").length <= 3) setPhone(""); }}
          onChange={(e) => setPhone(maskPhone(e.target.value))}
        />
        <div className="em" role="alert">{errs.phone}</div>
      </div>
      {member && F({ n: "email", label: "Email", type: "email" })}
      {member && (
        <div className={`fl${errs.sector ? " err" : ""}`}>
          <label htmlFor={id("sector")}>{tx(lang, "Faoliyat sohasi")} <i className="must">{t(lang, "must")}</i></label>
          <select id={id("sector")} name="sector" defaultValue="">
            <option value="">{tx(lang, "Tanlang")}</option>
            {dl(lang).RESEARCH.sectors.map(([s]) => <option key={s}>{s}</option>)}
          </select>
          <div className="em" role="alert">{errs.sector}</div>
        </div>
      )}
      {member && (
        <div className="fl">
          <label htmlFor={id("branches")}>{tx(lang, "Filiallar soni")}</label>
          <select id={id("branches")} name="branches">
            {["1", "2–5", "6–20", "20+", tx(lang, "Hali yoʻq (franchayzi)")].map((o) => <option key={o}>{o}</option>)}
          </select>
        </div>
      )}
      {!short && (
        <fieldset className="fl full" style={{ border: 0, padding: 0, margin: 0 }}>
          <legend style={{ fontWeight: 700, fontSize: 14, marginBottom: 7, padding: 0 }}>{t(lang, "who")}</legend>
          <div className="seg">
            {(["oFrz", "oInv", "oOth"] as const).map((k, i) => (
              <span key={k} style={{ display: "contents" }}>
                <input type="radio" name="who" id={id("w" + i)} value={t(lang, k)} defaultChecked={i === 0} />
                <label htmlFor={id("w" + i)}>{t(lang, k)}</label>
              </span>
            ))}
          </div>
        </fieldset>
      )}
      {!short && F({ n: "comment", label: t(lang, "comment"), type: "textarea", req: false, full: true })}
      <div className="full">
        <button className="btn b1 arrow" type="submit" disabled={busy}>{busy ? t(lang, "sending") : submitLabel || t(lang, "send")}</button>
        {fail && <p className="em" style={{ display: "block", color: "#d92d20", fontWeight: 600, marginTop: 10 }}>{t(lang, "sendErr")}</p>}
        <p className="consent" style={{ marginTop: 12 }}>
          {t(lang, "consent")} <Link href={`/${lang}/privacy`}>{t(lang, "privacy")}</Link>
        </p>
      </div>
    </form>
  );
}
