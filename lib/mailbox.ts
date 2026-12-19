/* Which FSA mailbox gets a lead: membership -> members@, standards / evaluation / certificate -> certification@, the rest -> info@ */
export function mailboxFor(form: string, page: string): string {
  const f = form.toLowerCase(), p = page.toLowerCase();
  if (/\/membership/.test(p) || /aʼzo|a'zo|членств|member/.test(f)) return "members@fsa.uz";
  if (/\/standards/.test(p) || /standart|стандарт|standard|sertifikat|сертифик|certif|baholat|baholash|audit|аудит|оцен|evaluat|assess/.test(f)) return "certification@fsa.uz";
  return "info@fsa.uz";
}

const LABEL: Record<string, string> = {
  form: "Forma", name: "Ism", phone: "Telefon", who: "Kim", company: "Kompaniya", email: "Email",
  sector: "Soha", branches: "Filiallar", comment: "Izoh", page: "Sahifa", lang: "Til",
};

/* Browser-side delivery through FormSubmit (no password needed; each mailbox is activated once by its owner). */
export async function sendViaFormSubmit(data: Record<string, string>): Promise<boolean> {
  const to = mailboxFor(data.form || "", data.page || "");
  const body: Record<string, string> = {
    _subject: `Yangi ariza — ${data.form || "sayt"} — ${data.name || ""}`,
    _template: "table",
    _captcha: "false",
  };
  if (data.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) body._replyto = data.email;
  for (const [k, v] of Object.entries(data)) if (v && !k.startsWith("_") && k !== "website") body[LABEL[k] || k] = String(v).slice(0, 2000);
  try {
    const ctl = new AbortController();
    const tm = setTimeout(() => ctl.abort(), 12000);
    const r = await fetch(`https://formsubmit.co/ajax/${to}`, {
      method: "POST", headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(body), signal: ctl.signal,
    });
    clearTimeout(tm);
    if (!r.ok) return false;
    const j = (await r.json().catch(() => ({}))) as { success?: string | boolean };
    return String(j.success) === "true";
  } catch { return false; }
}
