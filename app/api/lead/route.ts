import { NextResponse } from "next/server";

const clean = (v: unknown, max = 500) => String(v ?? "").replace(/[<>]/g, "").trim().slice(0, max);
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const lead = {
    form: clean(body.form, 120), name: clean(body.name, 120), phone: clean(body.phone, 40), who: clean(body.who, 60),
    company: clean(body.company, 160), email: clean(body.email, 160), sector: clean(body.sector, 80), branches: clean(body.branches, 40),
    comment: clean(body.comment, 2000), page: clean(body.page, 200), lang: clean(body.lang, 4),
    utm: ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].map((k) => body[k] ? `${k}=${clean(body[k], 100)}` : "").filter(Boolean).join(" "),
  };
  if (!lead.name || lead.phone.replace(/\D/g, "").length !== 12) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    const lines = [
      `<b>Yangi ariza — ${esc(lead.form)}</b>`, `👤 ${esc(lead.name)}`, `📞 ${esc(lead.phone)}`,
      lead.who && `Kim: ${esc(lead.who)}`, lead.company && `Kompaniya: ${esc(lead.company)}`, lead.email && `Email: ${esc(lead.email)}`,
      lead.sector && `Soha: ${esc(lead.sector)}`, lead.branches && `Filiallar: ${esc(lead.branches)}`, lead.comment && `Izoh: ${esc(lead.comment)}`,
      `Sahifa: ${esc(lead.page)} (${esc(lead.lang)})`, lead.utm && `UTM: ${esc(lead.utm)}`,
    ].filter(Boolean).join("\n");
    try {
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ chat_id: chat, text: lines, parse_mode: "HTML", disable_web_page_preview: true }),
      });
      if (!r.ok) console.error("telegram", r.status);
    } catch (e) { console.error("telegram", e); }
  } else {
    console.log("lead (Telegram sozlanmagan)", JSON.stringify(lead));
  }
  return NextResponse.json({ ok: true });
}
