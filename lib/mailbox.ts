/* Which FSA mailbox gets a lead: membership -> members@, standards / evaluation / certificate -> certification@, the rest -> info@ */
export function mailboxFor(form: string, page: string): string {
  const f = form.toLowerCase(), p = page.toLowerCase();
  if (/\/membership/.test(p) || /aʼzo|a'zo|членств|member/.test(f)) return "members@fsa.uz";
  if (/\/standards/.test(p) || /standart|стандарт|standard|sertifikat|сертифик|certif|baholat|baholash|audit|аудит|оцен|evaluat|assess/.test(f)) return "certification@fsa.uz";
  return "info@fsa.uz";
}

const LABEL: Record<string, string> = {
  form: "Forma", sheet: "Ariza joyi", name: "Ism", phone: "Telefon", who: "Kim", company: "Kompaniya", email: "Email",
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
  /* form-urlencoded + Accept only = a "simple" CORS request (no preflight); keepalive lets it finish even after we navigate to /thanks.
     FormSubmit can take 30+ s to answer once a form is active, so we do not wait for it: a quick refusal counts as failure, silence as sent. */
  const form = new URLSearchParams(body);
  const req = fetch(`https://formsubmit.co/ajax/${to}`, { method: "POST", headers: { accept: "application/json" }, body: form, keepalive: true })
    .then(async (r) => {
      if (!r.ok) return false;
      const j = (await r.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
      if (String(j.success) === "true") return true;
      return !/activat/i.test(String(j.message || "")) && String(j.success) !== "false";
    })
    .catch(() => false);
  const wait = new Promise<boolean>((res) => setTimeout(() => res(true), 4000));
  return Promise.race([req, wait]);
}
