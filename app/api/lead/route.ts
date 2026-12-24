import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { mailboxFor } from "@/lib/mailbox";
import { sheetOrOther } from "@/lib/sheets";

export const runtime = "nodejs";

const clean = (v: unknown, max = 500) => String(v ?? "").replace(/[<>\r]/g, "").trim().slice(0, max);
const line = (v: string) => v.replace(/\n/g, " ");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false }, { status: 400 }); }
  const lead = {
    form: line(clean(body.form, 120)), sheet: sheetOrOther(body.sheet), name: line(clean(body.name, 120)), phone: line(clean(body.phone, 40)), who: line(clean(body.who, 60)),
    company: line(clean(body.company, 160)), email: line(clean(body.email, 160)), sector: line(clean(body.sector, 80)), branches: line(clean(body.branches, 40)),
    comment: clean(body.comment, 2000), page: line(clean(body.page, 200)), lang: line(clean(body.lang, 4)),
    utm: ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"].map((k) => body[k] ? `${k}=${line(clean(body[k], 100))}` : "").filter(Boolean).join(" "),
  };
  if (!lead.name || lead.phone.replace(/\D/g, "").length !== 12) return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });

  const to = mailboxFor(lead.form, lead.page);
  const rows = ([
    ["Forma", lead.form], ["Ariza joyi", lead.sheet], ["Ism", lead.name], ["Telefon", lead.phone], ["Kim", lead.who], ["Kompaniya", lead.company],
    ["Email", lead.email], ["Soha", lead.sector], ["Filiallar", lead.branches], ["Izoh", lead.comment],
    ["Sahifa", `${lead.page} (${lead.lang})`], ["UTM", lead.utm],
  ] as [string, string][]).filter(([, v]) => v);

  let tried = 0, sent = 0;

  /* 0) Google Sheets through an Apps Script web app (Vercel env: SHEETS_WEBHOOK_URL). A copy of every lead;
        it runs alongside the mail and does not count as mail delivery. Script: scripts/sheets-apps-script.js */
  const sheetUrl = process.env.SHEETS_WEBHOOK_URL;
  const sheetP: Promise<boolean> = sheetUrl
    ? fetch(sheetUrl, {
        method: "POST", headers: { "content-type": "text/plain;charset=utf-8" }, redirect: "follow", signal: AbortSignal.timeout(9000),
        body: JSON.stringify({ ...lead, mailbox: to }),
      }).then((r) => { if (!r.ok) console.error("sheets", r.status); return r.ok; }).catch((e) => { console.error("sheets", e instanceof Error ? e.message : e); return false; })
    : Promise.resolve(false);

  /* 1) email through the FSA Zoho mailbox (Vercel env: SMTP_USER, SMTP_PASS; optional SMTP_HOST, SMTP_PORT) */
  const user = process.env.SMTP_USER, pass = process.env.SMTP_PASS;
  if (user && pass) {
    tried++;
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const tr = nodemailer.createTransport({ host: process.env.SMTP_HOST || "smtp.zoho.com", port, secure: port === 465, auth: { user, pass } });
      const validReply = /^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(lead.email);
      await tr.sendMail({
        from: { name: "FSA.UZ sayt", address: user },
        to,
        replyTo: validReply ? lead.email : undefined,
        subject: `Yangi ariza — ${lead.form || "sayt"} — ${lead.name}`,
        text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
        html: `<h2 style="font-family:Arial,sans-serif">Yangi ariza — ${esc(lead.form)}</h2><table style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">${rows.map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#666;vertical-align:top">${esc(k)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(v)}</td></tr>`).join("")}</table>`,
      });
      sent++;
    } catch (e) { console.error("smtp", e instanceof Error ? e.message : e); }
  }

  /* 2) Telegram (optional) */
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (token && chat) {
    tried++;
    const text = [`<b>Yangi ariza — ${esc(lead.form)}</b>`, ...rows.slice(1).map(([k, v]) => `${esc(k)}: ${esc(v)}`), `→ ${to}`].join("\n");
    try {
      const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ chat_id: chat, text, parse_mode: "HTML", disable_web_page_preview: true }),
      });
      if (r.ok) sent++; else console.error("telegram", r.status);
    } catch (e) { console.error("telegram", e); }
  }

  const saved = await sheetP;
  if (!tried) console.log("lead (pochta va Telegram sozlanmagan)", to, JSON.stringify(lead));
  if (tried && !sent) return NextResponse.json({ ok: false, error: "delivery", saved }, { status: 502 });
  return NextResponse.json({ ok: true, delivered: sent > 0, saved });
}
