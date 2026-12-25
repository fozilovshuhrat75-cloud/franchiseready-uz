/* Builds public/pdf/*.pdf (checklist, research, standard in uz/ru/en) from lib/data.ts.
   Run from the project root, needs esbuild, puppeteer-core and Chrome:
   npx esbuild scripts/pdf/build.ts --bundle --platform=node --external:puppeteer-core --outfile=/tmp/pdf.cjs
   CHROME=/usr/bin/google-chrome node /tmp/pdf.cjs */
import fs from "node:fs";
import puppeteer from "puppeteer-core";
import { dl, fnum, CONTACT } from "../../lib/data";
import { tx } from "../../lib/tx";
import type { Lang } from "../../lib/i18n";

const DIR = "scripts/pdf/";
const SUB = { latin: "U+0000-00FF,U+2000-206F,U+20AC,U+2122", "latin-ext": "U+0100-02BA,U+02BD-02FF,U+1E00-1EFF", uz: "U+02BB-02BC", cyrillic: "U+0400-04FF,U+2116" };
const fonts = [400, 600, 700, 800].flatMap((w) => Object.entries(SUB).map(([s, r]) =>
  `@font-face{font-family:M;font-weight:${w};unicode-range:${r};src:url(data:font/woff2;base64,${fs.readFileSync(`${DIR}fonts/manrope-${s}-${w}-normal.woff2`).toString("base64")}) format("woff2")}`)).join("");
const logo = `<svg viewBox="546 474 828 132">${fs.readFileSync(`${DIR}logo.svgfrag`, "utf8")}</svg>`;
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const L = { uz: 0, ru: 1, en: 2 };
const pick = (l: Lang, a: [string, string, string]) => a[L[l]];

const css = (foot: string) => `${fonts}
@page{size:A4;margin:16mm 16mm 18mm;@bottom-left{content:"${foot}";width:85%;white-space:nowrap;font:600 8.5px M;color:#6b6b6b}@bottom-right{content:counter(page) " / " counter(pages);font:700 8.5px M;color:#171717}}
*{box-sizing:border-box;margin:0;padding:0}html{-webkit-print-color-adjust:exact}
body{font:400 11px/1.5 M,sans-serif;color:#171717}
.top{display:flex;justify-content:space-between;align-items:center;padding-bottom:14px;border-bottom:2px solid #171717}.top svg{height:38px;display:block}.top span{font-weight:700;font-size:10px;text-align:right}
h1{font-size:34px;line-height:1.1;font-weight:800;letter-spacing:-.02em;margin:26px 0 10px;max-width:15.5em;text-wrap:balance}
.lead{font-size:13px;line-height:1.55;color:#3a3a3a;max-width:44em}
h2{font-size:19px;line-height:1.2;font-weight:800;letter-spacing:-.01em;margin:26px 0 10px;break-after:avoid}h2 small{display:block;font-size:11px;font-weight:400;color:#555;letter-spacing:0;margin-top:4px;line-height:1.5}
h3{font-size:13px;font-weight:800;line-height:1.3}
.sec{break-inside:avoid}
table{width:100%;border-collapse:collapse;font-size:11px}th{font-size:9.5px;font-weight:700;text-align:left;color:#555;padding:6px 8px;border-bottom:1.5px solid #171717}td{padding:7px 8px;border-bottom:1px solid #e2e2e2;vertical-align:top}tr{break-inside:avoid}.n{text-align:right;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
td .b{height:7px;border-radius:4px;background:#ff5200;min-width:2px;margin-top:5px}td .b.bl{background:#333dec}
.box{background:#f2f2f2;border-radius:12px;padding:14px 16px;break-inside:avoid}
.note{margin-top:18px;font-size:10px;line-height:1.55;color:#555;border-top:1px solid #d5d5d5;padding-top:10px;break-inside:avoid}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:20px}.k{background:#f2f2f2;border-radius:12px;padding:12px 14px}.k b{display:block;font-size:24px;line-height:1.15;font-weight:800;letter-spacing:-.02em}.k.o{background:#ff5200}.k span{font-size:10.5px;line-height:1.35;display:block;margin-top:3px}
.crit{break-inside:avoid;padding:12px 0;border-bottom:1px solid #dcdcdc}.crit .h{display:flex;gap:10px;align-items:baseline}.crit .h i{font-style:normal;font-weight:800;color:#ff5200;width:20px;flex:none}.crit .h h3{flex:1}.crit .h b{font-size:11px;font-weight:800;white-space:nowrap}.crit p{margin:3px 0 0 30px;color:#444}.crit ul{margin:7px 0 0 30px;list-style:none}.crit li{padding:2px 0 2px 14px;position:relative}.crit li:before{content:"";position:absolute;left:0;top:8px;width:5px;height:5px;border-radius:50%;background:#333dec}
.chk{break-inside:avoid;margin-top:14px}.chk .h{display:flex;gap:10px;align-items:baseline;padding-bottom:6px;border-bottom:1.5px solid #171717}.chk .h i{font-style:normal;font-weight:800;color:#ff5200;width:20px}.chk .r{display:grid;grid-template-columns:1fr 40px 40px 200px;gap:10px;align-items:center;padding:6.5px 0;border-bottom:1px solid #e2e2e2;font-size:11.5px;line-height:1.35}.chk .r u{display:block;width:15px;height:15px;border:1.5px solid #171717;border-radius:4px;margin:auto}.chk .r em{display:block;height:15px;border-bottom:1px solid #b5b5b5}
.hd{display:grid;grid-template-columns:1fr 40px 40px 200px;gap:10px;font-size:9.5px;font-weight:700;color:#555;margin-top:22px}.hd span:nth-child(2),.hd span:nth-child(3){text-align:center}
.f{display:grid;grid-template-columns:1fr 1fr;gap:12px 22px;margin-top:20px}.f div{font-size:10px;font-weight:700;color:#555;border-bottom:1px solid #999;padding-bottom:18px}
.lvs{margin:8px 0 10px;font-size:13px}.yr{margin:0 0 14px}.lv{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.lv div{border-radius:12px;padding:12px 13px;background:#f2f2f2;break-inside:avoid}.lv .a{background:#ff5200}.lv .m{background:#333dec;color:#fff}.lv .y{background:#ffc627}.lv b{display:block;font-size:14px;font-weight:800}.lv strong{display:block;font-size:11px;margin:1px 0 6px}.lv p{font-size:10px;line-height:1.45}
ol{padding-left:18px}ol li{padding:3px 0 3px 4px}ol li::marker{font-weight:800;color:#ff5200}
.two{display:grid;grid-template-columns:1fr 1fr;gap:8px}.two .box b{font-weight:800;display:block;margin-bottom:3px}`;

const page = (l: Lang, foot: string, tag: string, body: string) =>
  `<!doctype html><html lang="${l}"><head><meta charset="utf-8"><title>${esc(foot)}</title><style>${css(foot.replace(/"/g, ""))}</style></head><body><div class="top">${logo}<span>${esc(tag)}</span></div>${body}</body></html>`;

function checklist(l: Lang) {
  const t = (a: string, b: string, c: string) => esc(pick(l, [a, b, c]));
  const D = dl(l);
  const title = pick(l, ["Franchayzi uchun tekshiruv chek-listi", "Чек-лист проверки для франчайзи", "Due diligence checklist for franchisees"]);
  return page(l, `FSA · ${title} · fsa.uz`, pick(l, ["Bepul material · dekabr 2026", "Бесплатный материал · декабрь 2026", "Free material · December 2026"]), `
<h1>${esc(title)}</h1><p class="lead">${t("Franshiza sotib olishdan oldin franchayzordan soʻraladigan 30 ta band. Ular MOS-F standartining 10 boʻlimi boʻyicha tuzilgan. Har bir band uchun hujjat soʻrang, javobni belgilang va izoh yozing.", "30 пунктов, которые стоит запросить у франчайзора до покупки франшизы. Они составлены по 10 разделам стандарта MOS-F. По каждому пункту запросите документ, отметьте ответ и запишите комментарий.", "30 points to ask the franchisor about before you buy a franchise. They follow the 10 sections of the MOS-F standard. For each point, ask for a document, mark the answer and add a note.")}</p>
<div class="f"><div>${t("Brend", "Бренд", "Brand")}</div><div>${t("Sana", "Дата", "Date")}</div><div>${t("Franchayzor vakili", "Представитель франчайзора", "Franchisor's representative")}</div><div>${t("Reyestrdagi sertifikat raqami (fsa.uz/verify)", "Номер сертификата в реестре (fsa.uz/verify)", "Certificate number in the registry (fsa.uz/verify)")}</div></div>
<div class="hd"><span>${t("Nimani soʻrash kerak", "Что запросить", "What to ask for")}</span><span>${t("Bor", "Есть", "Yes")}</span><span>${t("Yoʻq", "Нет", "No")}</span><span>${t("Izoh yoki hujjat nomi", "Комментарий или название документа", "Note or document name")}</span></div>
${D.CRIT.map((c, i) => `<div class="chk"${i ? "" : ' style="margin-top:6px"'}><div class="h"><i>${i + 1}</i><h3>${esc(c.t)}</h3></div>${c.l.map((x) => `<div class="r"><span>${esc(x)}</span><u></u><u></u><em></em></div>`).join("")}</div>`).join("")}
<h2>${t("Ochiq qolgan savollar", "Открытые вопросы", "Open questions")}</h2><div class="sec">${"<div style='border-bottom:1px solid #b5b5b5;height:26px'></div>".repeat(5)}</div>
<p class="note">${t("Chek-listni franchayzi oʻzi toʻldiradi. Bu umumiy maʼlumot: rasmiy MOS-F bahosi ham, investitsiya yoki huquqiy maslahat ham emas. FSA baholaydi, lekin maslahat bermaydi va franshiza sotmaydi. Sertifikatni bepul tekshirish: fsa.uz/verify", "Чек-лист франчайзи заполняет самостоятельно. Это общая информация: не официальная оценка MOS-F и не инвестиционная или юридическая консультация. FSA оценивает, но не консультирует и не продаёт франшизы. Бесплатная проверка сертификата: fsa.uz/verify", "The franchisee fills in this checklist independently. It is general information: neither an official MOS-F score nor investment or legal advice. FSA evaluates, but does not consult or sell franchises. Free certificate check: fsa.uz/verify")}</p>`);
}

function research(l: Lang) {
  const t = (a: string, b: string, c: string) => esc(pick(l, [a, b, c]));
  const R = dl(l).RESEARCH;
  const n = (v: number, s = "") => fnum(l, v) + s;
  const title = pick(l, ["Oʻzbekiston franshiza bozori", "Рынок франшиз Узбекистана", "The franchise market of Uzbekistan"]);
  const src = pick(l, ["FSA tadqiqoti, dekabr 2026", "Исследование FSA, декабрь 2026", "FSA research, December 2026"]);
  const max = R.sectors[0][1];
  return page(l, `${src} · fsa.uz`, src, `
<h1>${esc(title)}</h1><p class="lead">${esc(R.summary)}</p>
<div class="grid">${R.kpis.slice(0, 6).map((k, i) => `<div class="k${i ? "" : " o"}"><b>${n(k[0], k[1])}</b><span>${esc(k[2])}</span></div>`).join("")}</div>
<div class="sec"><h2>${t("Bozor tuzilishi", "Структура рынка", "Market structure")}</h2><table><tr><th>${t("Koʻrsatkich", "Показатель", "Measure")}</th><th class="n">${t("Soni", "Количество", "Number")}</th><th>${t("Izoh", "Примечание", "Note")}</th></tr>${R.funnel.map((f) => `<tr><td>${esc(f[0])}</td><td class="n">${n(f[1], f[2])}</td><td>${esc(f[3])}</td></tr>`).join("")}</table></div>
<div class="sec"><h2>${t("Franshiza brendlarining kelib chiqishi", "Происхождение франчайзинговых брендов", "Origin of franchise brands")}</h2><table><tr><th style="width:24%">${t("Kelib chiqishi", "Происхождение", "Origin")}</th><th style="width:44%"></th><th class="n">${t("Ulushi", "Доля", "Share")}</th><th class="n">${t("Brendlar", "Бренды", "Brands")}</th></tr>${R.origin.map((o) => `<tr><td>${esc(o[0])}</td><td><div class="b bl" style="width:${o[1]}%"></div></td><td class="n">${n(o[1], "%")}</td><td class="n">${n(o[2])}</td></tr>`).join("")}</table></div>
<div class="sec"><h2>${t("Sohalar", "Отрасли", "Sectors")}<small>${t("Ulush 3 va undan koʻp nuqtali 111 ta franshiza tarmogʻi ichida hisoblangan.", "Доля рассчитана среди 111 франчайзинговых сетей с 3 и более точками.", "Shares are calculated among the 111 franchise chains with 3 or more outlets.")}</small></h2><table><tr><th style="width:30%">${t("Soha", "Отрасль", "Sector")}</th><th style="width:20%"></th><th class="n">${t("Ulushi", "Доля", "Share")}</th><th class="n">${t("Franshiza tarmoqlari", "Франчайзинговые сети", "Franchise chains")}</th><th class="n">${t("Brendlar", "Бренды", "Brands")}</th><th class="n">${t("3+ nuqtali tarmoqlar", "Сети от 3 точек", "Chains with 3+ outlets")}</th></tr>${R.sectors.map((s) => `<tr><td>${esc(s[0])}</td><td><div class="b" style="width:${(s[1] / max) * 100}%"></div></td><td class="n">${n(s[1], "%")}</td><td class="n">${n(s[2])}</td><td class="n">${n(s[3])}</td><td class="n">${n(s[4])}</td></tr>`).join("")}</table></div>
<div class="sec"><h2>${t("Brendlar nuqtalari soni boʻyicha", "Бренды по числу точек", "Brands by number of outlets")}</h2><table><tr><th style="width:24%">${t("Nuqtalar", "Точки", "Outlets")}</th><th style="width:44%"></th><th class="n">${t("Ulushi", "Доля", "Share")}</th><th class="n">${t("Brendlar", "Бренды", "Brands")}</th></tr>${R.branches.map((b) => `<tr><td>${esc(b[0])}</td><td><div class="b bl" style="width:${b[1]}%"></div></td><td class="n">${n(b[1], "%")}</td><td class="n">${n(b[2])}</td></tr>`).join("")}</table><p style="margin-top:8px;color:#444">${esc(R.netNote)}</p></div>
<h2>${t("Metodologiya", "Методология", "Methodology")}<small>${t("Nechta brend, qachon va qanday hisoblangan.", "Сколько брендов, когда и как посчитано.", "How many brands, when and how they were counted.")}</small></h2><div class="two">${R.meth.map((m) => `<div class="box"><b>${esc(m[0])}</b>${esc(m[1])}</div>`).join("")}</div>
<p class="note">${t("Raqamlardan foydalanganda manba sifatida “FSA tadqiqoti, dekabr 2026” deb koʻrsating. Bu umumiy maʼlumot, investitsiya maslahati emas. Savollar uchun:", "При использовании данных указывайте источник: «Исследование FSA, декабрь 2026». Это общая информация, а не инвестиционная консультация. Для вопросов:", "When using these figures, cite “FSA research, December 2026”. This is general information, not investment advice. Questions:")} ${CONTACT.email}</p>`);
}

function standard(l: Lang) {
  const t = (a: string, b: string, c: string) => esc(pick(l, [a, b, c]));
  const u = (s: string) => esc(tx(l, s));
  const D = dl(l);
  const title = pick(l, ["MOS-F franshiza standarti", "Стандарт франшизы MOS-F", "The MOS-F franchise standard"]);
  const pts = pick(l, ["ball", "баллов", "points"]);
  return page(l, `FSA · ${title} · v1.0 · fsa.uz`, pick(l, ["Versiya 1.0 · dekabr 2026", "Версия 1.0 · декабрь 2026", "Version 1.0 · December 2026"]), `
<h1>${esc(title)}</h1><p class="lead">${u("Franshizani baholash uchun 10 ta ochiq mezon va 100 ballik tizim. Franchayzor oʻz tizimini standart bilan solishtiradi, franchayzi esa nimaga qarash kerakligini biladi.")}</p>
<h2>${t("Darajalar", "Уровни", "Levels")}</h2><div class="lv">${D.LEVELS.map((v, i) => `<div class="${["a", "m", "y", ""][i]}"><b>${esc(v.g)}</b><strong>${esc(v.r)}</strong><p>${esc(v.d)}</p></div>`).join("")}</div>
<p class="lvs"><b>F1<svg width="14" height="9" viewBox="0 0 14 9" style="margin:0 5px"><path d="M0 4.5h12M8.5 1l3.7 3.5L8.5 8" fill="none" stroke="#171717" stroke-width="1.6"/></svg>F2<svg width="14" height="9" viewBox="0 0 14 9" style="margin:0 5px"><path d="M0 4.5h12M8.5 1l3.7 3.5L8.5 8" fill="none" stroke="#171717" stroke-width="1.6"/></svg>F3</b> — ${u("eng yuqori")}</p>
<div class="box yr"><b>${u("MOS-F3 uchun har yili yengil nazorat")}.</b> ${u("Hujjatlar yangilanadi, franchayzilar soʻrovi oʻtkaziladi, shikoyatlar tekshiriladi.")}</div>
<h2>${t("10 boʻlim va ballar", "10 разделов и баллы", "10 sections and points")}<small>${t("Har bir mezon standartning alohida boʻlimi. Jami 100 ball, 30 ta tekshiruv bandi.", "Каждый критерий — отдельный раздел стандарта. Всего 100 баллов и 30 пунктов проверки.", "Each criterion is a separate section of the standard. 100 points and 30 checks in total.")}</small></h2>
${D.CRIT.map((c, i) => `<div class="crit"><div class="h"><i>${i + 1}</i><h3>${esc(c.t)}</h3><b>${c.w} ${esc(pts)}</b></div><p>${esc(c.d)}</p><ul>${c.l.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
<div class="sec"><h2>${u("Baholash qanday oʻtadi")}</h2><div class="box"><ol><li>${t("Franchayzor ariza va hujjatlarni topshiradi.", "Франчайзор подаёт заявку и документы.", "The franchisor submits an application and documents.")}</li><li>${u("Mustaqil baholovchilar shartnoma, P&L va qoʻllanmalarni tekshiradi.")}</li><li>${u("Mustaqil baholovchilar amaldagi filiallarga borib, standartlar qogʻozda emas, hayotda ishlashini tekshiradi.")}</li><li>${t("Yashirin xaridor xizmat sifatini tekshiradi.", "Тайный покупатель проверяет качество сервиса.", "A mystery shopper checks the quality of service.")}</li><li>${u("10 boʻlim boʻyicha mustaqil baholash. Natija: ball, daraja, kamchiliklar roʻyxati va reyestrda joy.")}</li></ol></div></div>
<div class="sec"><h2>${u("Sertifikat qachon bekor qilinadi")}</h2><div class="box"><ol>${["Brend notoʻgʻri yoki soxta maʼlumot bergani aniqlansa", "Qayta tekshiruvda umumiy ball 50 dan pastga tushsa", "MOS-F1 darajasida kamchiliklar 6 oy ichida tuzatilmasa", "Brend qayta tekshiruvdan bosh tortsa", "Sertifikat yoki FSA belgisi notoʻgʻri ishlatilsa"].map((x) => `<li>${u(x)}</li>`).join("")}</ol></div><p style="margin-top:8px;color:#444">${u("Holat reyestrda koʻrinadi: avval «toʻxtatilgan», keyin «bekor qilingan». Bekor qilingan sertifikat reyestrdan oʻchirilmaydi.")}</p></div>
<div class="sec"><h2>${u("Natijaga qanday eʼtiroz bildiriladi")}</h2><div class="box"><ol>${[["Yozma murojaat.", "Brend nomi, reyestr raqami va qaysi mezon balliga rozi emasligingizni yozing, dalillarni ilova qiling."], ["Qayta koʻrib chiqish.", "Murojaatni dastlabki baholashda qatnashmagan boshqa mustaqil baholovchi koʻradi."], ["Yakuniy qaror.", "Qarorni Standart kengashi qabul qiladi. Brend sabablari yozilgan yozma javob oladi."]].map(([a, b]) => `<li><b>${u(a)}</b> ${u(b)}</li>`).join("")}</ol></div><p style="margin-top:8px;color:#444">${u("Eʼtiroz uchun pochta:")} certification@fsa.uz</p></div>
<p class="note">${u("FSA — notijorat assotsiatsiya. Biz baholaymiz, lekin maslahat bermaymiz va franshiza sotmaymiz. Baholashni FSA reyestridagi mustaqil baholovchilar oʻtkazadi. Toʻlov natijaga taʼsir qilmaydi.")} ${u("Bu daromad kafolati yoki investitsiya tavsiyasi emas.")}</p>`);
}

(async () => {
  const b = await puppeteer.launch({ executablePath: process.env.CHROME, args: ["--no-sandbox"] });
  const p = await b.newPage();
  for (const l of ["uz", "ru", "en"] as Lang[])
    for (const [name, html] of [[`fsa-checklist-${l}`, checklist(l)], [`fsa-research-2026-${l}`, research(l)], [`fsa-standard-v1-${l}`, standard(l)]] as const) {
      await p.setContent(html, { waitUntil: "load" });
      await p.evaluate(() => Promise.all([...document.fonts].map((f) => f.load())).then(() => undefined)); // footer glyphs load too late otherwise
      await p.pdf({ path: `public/pdf/${name}.pdf`, preferCSSPageSize: true, printBackground: true, tagged: true });
    }
  await b.close();
})();
