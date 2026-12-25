// NAMUNA MA'LUMOT: barcha brendlar, ballar, raqamlar va yangiliklar shartli.
// Haqiqiy ma'lumot CMS / admin paneldan keladi (TZ 4.3).

import type { Lang } from "./i18n";
import { loc } from "./tx";

export type Criterion = { t: string; w: number; d: string; l: string[] };

export const CRIT: Criterion[] = [
  { t: "Brend va huquqiy himoya", w: 10, d: "Tovar belgisi roʻyxatdan oʻtgan, franshiza berish huquqi aniq.", l: ["Tovar belgisi guvohnomasi (Oʻzbekiston)", "Brend egasining franshiza berish huquqi", "Ochiq sud nizolari yoʻqligi"] },
  { t: "Biznes modelning isboti", w: 15, d: "Model kamida 2 ta filialda va 1 yildan ortiq vaqt ishlab, natija koʻrsatgan.", l: ["Kamida 2 ta ishlayotgan nuqta", "12 oydan ortiq faoliyat tarixi", "Kamida bitta filial foydada"] },
  { t: "Moliyaviy shaffoflik", w: 15, d: "Franchayziga daromad, xarajat va qoplanish muddati haqida tasdiqlangan maʼlumot beriladi.", l: ["Bir nuqtaning P&L namunasi", "Investitsiya hajmi va tarkibi", "Qoplanish muddatining hisob-kitobi"] },
  { t: "Franshiza paketi va qoʻllanmalar", w: 10, d: "Operatsion qoʻllanma, standartlar kitobi va brendbuk tayyor.", l: ["Operatsion qoʻllanma (brendbuk, standartlar)", "Nuqtani ochish boʻyicha reja", "Yetkazib beruvchilar roʻyxati"] },
  { t: "Oʻqitish tizimi", w: 10, d: "Franchayzi jamoasi uchun boshlangʻich va doimiy oʻqitish mavjud.", l: ["Boshlangʻich oʻquv dasturi", "Xodimlar uchun materiallar", "Bilimni tekshirish tartibi"] },
  { t: "Qoʻllab-quvvatlash", w: 10, d: "Ochilishdan keyin ham marketing, operatsion va IT yordam beriladi.", l: ["Ochilishda joyida yordam", "Masʼul menejer (account manager)", "Javob berish muddati belgilangan"] },
  { t: "Adolatli shartnoma", w: 10, d: "Shartnoma ikki tomon huquqlarini muvozanatda saqlaydi, chiqish shartlari aniq.", l: ["Hudud va eksklyuzivlik aniq", "Royalti va toʻlovlar yozilgan", "Shartnomani bekor qilish tartibi"] },
  { t: "Investitsiya va iqtisodiyot", w: 10, d: "Investitsiya va qoplanish muddati real va bozor uchun asosli.", l: ["Ochiq paushal va royalti", "Qoplanish muddati boʻyicha real maʼlumot", "Aylanma mablagʻ hisobga olingan"] },
  { t: "Marketing tizimi", w: 5, d: "Markaziy marketing va franchayzi uchun lokal marketing vositalari bor.", l: ["Marketing fondi qoidalari", "Lokal marketing toʻplami", "Raqamli kanallar"] },
  { t: "Hisobot va nazorat", w: 5, d: "Sifat nazorati va hisobot tizimi muntazam ishlaydi.", l: ["Muntazam audit (mystery shopper)", "Yagona hisobot tizimi", "Sifat koʻrsatkichlari"] },
];

/* Highest level first. The founder decided (client PDF, 2026-12-25) that MOS-F3 is the top: F1 → F2 → F3. */
export const LEVELS = [
  { g: "MOS-F3", r: "85–100 ball", n: "Namunaviy", d: "Standartga toʻliq mos. Sertifikat 2 yil. Har yili yengil nazorat: hujjatlar yangilanadi, franchayzilar soʻrovi oʻtkaziladi, shikoyatlar tekshiriladi.", term: "2 yil" },
  { g: "MOS-F2", r: "70–84 ball", n: "Mos", d: "Standartga mos, kichik kamchiliklar bilan. Sertifikat 1 yilga.", term: "1 yil" },
  { g: "MOS-F1", r: "50–69 ball", n: "Shartli mos", d: "Sertifikat 6 oy, kamchiliklar 6 oy ichida tuzatiladi.", term: "6 oy" },
  { g: "Sertifikatsiz", r: "0–49 ball", n: "Mos emas", d: "Sertifikat berilmaydi, kamchiliklar roʻyxati beriladi.", term: "—" },
];

/** Has this level a certificate? (the 4th level, below 50 points, has none) */
export const certified = (l: { g: string }) => l.g.startsWith("MOS");

/* Money (inv, fee, fixed royalty) is in million soʻm. no = registry number like "FSA-2026-0001";
   at = date of the evaluation, to = certificate valid until (both ISO dates).
   hold: "paused" (toʻxtatilgan) or "revoked" (bekor qilingan). Never delete a revoked brand: set hold instead. */
type RawFranchise = {
  id: string; n: string; s: string; c: string; y: number; inv: [number, number]; fee: number; roy: string;
  pay: number; loc: number; lp: number; cl: number; cs: number[]; no: string; at: string; to: string; hold?: "paused" | "revoked";
};

export type Franchise = RawFranchise & { sc: number; g: string; gk: "A" | "B" | "C" | "X"; gr: number; ini: string };

/* Certified brands: one list feeds both the registry (/verify) and the rating. Sample brands were removed
   at the client's request (bek, 2026-12-23): only brands that really pass the FSA evaluation go here. */
const RAW: RawFranchise[] = [];

/** FSA levels are named MOS-F1/F2/F3 (bek, 2026-12-18); the top level is MOS-F3; gk keeps A (top)/B/C/X as the internal key for styles and URL filters */
export const GRADE_NAME = { A: "MOS-F3", B: "MOS-F2", C: "MOS-F1", X: "Sertifikatsiz" } as const;

/* Every certificate ever issued, revoked ones included. A brand without a certificate is not published anywhere. */
export const REGISTRY: Franchise[] = RAW.map((f) => {
  const sc = f.cs.reduce((a, b) => a + b, 0);
  const gk: Franchise["gk"] = sc >= 85 ? "A" : sc >= 70 ? "B" : sc >= 50 ? "C" : "X";
  const g = GRADE_NAME[gk];
  return {
    ...f,
    sc,
    g,
    gk,
    gr: Math.round(((f.loc - f.lp) / Math.max(f.lp, 1)) * 100),
    ini: f.n.split(" ").map((w) => w[0]).join("").slice(0, 2),
  };
}).filter((f) => f.gk !== "X").sort((a, b) => b.sc - a.sc);

/* The rating shows the registry without revoked certificates */
export const FRANCHISES: Franchise[] = REGISTRY.filter((f) => f.hold !== "revoked");

export type CertStatus = "valid" | "expired" | "paused" | "revoked";
export const certStatus = (f: Pick<Franchise, "to" | "hold">, today = new Date().toISOString().slice(0, 10)): CertStatus =>
  f.hold ?? (f.to < today ? "expired" : "valid");

export const SECTORS = [...new Set(FRANCHISES.map((f) => f.s))];
/* The whole site uses one currency, soʻm (bek 2026-12-25). Amounts are in million soʻm; from 1 000 mln they read as mlrd. */
const MLN: Record<Lang, [string, string]> = { uz: [" mln soʻm", " mlrd soʻm"], ru: [" млн сум", " млрд сум"], en: ["M UZS", "B UZS"] };
export function som(v: number, lang: Lang = "uz"): string {
  const a = Math.abs(v), big = a >= 1000;
  const n = big ? Math.round(a / 100) / 10 : a >= 100 ? Math.round(a) : Math.round(a * 10) / 10;
  return (v < 0 && n ? "−" : "") + fnum(lang, n) + MLN[lang][big ? 1 : 0];
}
export const somRange = (a: [number, number], lang: Lang = "uz") =>
  a[1] < 1000 || a[0] >= 1000 ? `${fnum(lang, a[0] >= 1000 ? Math.round(a[0] / 100) / 10 : a[0])}–${som(a[1], lang)}` : `${som(a[0], lang)} – ${som(a[1], lang)}`;
export const levelOf = (f: Franchise, lang: Lang = "uz") => dl(lang).LEVELS["ABCX".indexOf(f.gk)];
export const getFranchise = (id: string, lang: Lang = "uz") => dl(lang).FRANCHISES.find((f) => f.id === id);

/* FSA only evaluates: no consulting, no separate audit, no buy / don't buy advice (bek's edit list, 2026-12-25).
   act: apply = lead form, verify = registry page, list = free PDF */
export const SERVICES: { id: string; icon: string; act: "apply" | "verify" | "list"; t: string; x: string; d: string; who: string; res: string; time: string }[] = [
  { id: "cert", icon: "cert", act: "apply", t: "Franshiza sertifikatlash", x: "10 boʻlim boʻyicha mustaqil baholash. Natija: ball, daraja, kamchiliklar roʻyxati va reyestrda joy.", d: "10 boʻlim boʻyicha mustaqil baholash: hujjatlar tahlili, joyida audit va yashirin xaridor.", who: "Franshiza berayotgan yoki bermoqchi boʻlgan brendlar", res: "Ball, daraja, kamchiliklar roʻyxati va reyestrda joy", time: "3–4 hafta" },
  { id: "verify", icon: "search", act: "verify", t: "Sertifikatni tekshirish", x: "Bepul, reyestr orqali.", d: "Brend nomi yoki sertifikat raqamini kiriting: reyestr daraja, ball, sana va holatni koʻrsatadi.", who: "Franshiza tanlayotgan har bir kishi", res: "Sertifikat amalda yoki yoʻqligi", time: "Bepul" },
  { id: "list", icon: "audit", act: "list", t: "Franchayzi uchun tekshiruv chek-listi", x: "Bepul PDF.", d: "Franshiza sotib olishdan oldin franchayzordan soʻraladigan 30 ta band, standartning 10 boʻlimi boʻyicha.", who: "Franshiza sotib olmoqchi boʻlgan franchayzilar", res: "Oʻzingiz toʻldiradigan PDF chek-list", time: "Bepul" },
  { id: "edu", icon: "learn", act: "apply", t: "Taʼlim va seminarlar", x: "Standart, oshkoralik va franchayzi huquqlari boʻyicha.", d: "Standart, oshkoralik va franchayzi huquqlari boʻyicha seminarlar.", who: "Franchayzorlar, franchayzilar va ularning jamoalari", res: "Bilim va oʻquv materiallari", time: "1 kundan 4 haftagacha" },
];

/* FSA market study, state 2026-12-18 (bek's file "FSA_saytchi_uchun_1812"). Numbers are real; sources are not named on the site. */
export const RESEARCH = {
  year: 2026,
  asOf: "dekabr 2026",
  summary:
    "Oʻzbekistonda 95 718 ta brend faoliyat yuritadi, ulardan kamida 159 tasi franshiza bilan ishlaydi. Brendlarning 83 foizida bittagina savdo nuqtasi bor: tizimlashgan tarmoqlar hali kam, franshiza uchun boʻsh joy esa katta.",
  chips: [[95718, "brend"], [9, "soha"]] as [number, string][],
  /* value, suffix, label, highlight */
  kpis: [
    [159, "+", "franshiza bilan ishlaydigan brend", 1], [30, "%", "mahalliy franshiza brendlari", 0], [64, "%", "xorijiy franshiza brendlari", 0], [95718, "", "faol brend", 0],
    [144584, "", "savdo va xizmat nuqtasi", 0], [6085, "", "3 va undan koʻp nuqtali tarmoq", 0], [16, "%", "brendlarning 2 va undan koʻp nuqtasi bor", 0],
  ] as [number, string, string, number][],
  home: [
    [159, "+", "franshiza bilan ishlaydigan brend"], [30, "%", "mahalliy franshiza brendlari"], [6085, "", "3 va undan koʻp nuqtali tarmoq"], [16, "%", "brendlarning 2 va undan koʻp nuqtasi bor"],
  ] as [number, string, string][],
  /* market structure funnel: name, value, suffix, note, short chart label */
  funnel: [
    ["Faol brendlar", 95718, "", "barcha sohalar", "Brendlar"],
    ["3 va undan koʻp nuqtali tarmoqlar", 6085, "", "brendlarning 6,4 foizi", "3+ nuqta"],
    ["5 va undan koʻp nuqtali tarmoqlar", 2103, "", "brendlarning 2,2 foizi", "5+ nuqta"],
    ["Franshiza bilan ishlaydigan brendlar", 159, "+", "kamida", "Franshiza"],
  ] as [string, number, string, string, string][],
  /* name, share % (inside 111 franchise networks with 3+ points), franchise networks, brands in sector, 3+ point networks */
  sectors: [
    ["Ovqatlanish", 44.1, 49, 13125, 804], ["Chakana savdo", 24.3, 27, 26700, 1877], ["Xizmatlar", 10.8, 12, 26161, 1961],
    ["Sogʻliq va goʻzallik", 7.2, 8, 10426, 452], ["Sport va koʻngilochar", 5.4, 6, 2924, 177], ["Boshqa (taʼlim, mehmonxona, avto, koʻchmas mulk)", 8.1, 9, 16382, 814],
  ] as [string, number, number, number, number][],
  /* brands by number of points: label, share %, brands */
  branches: [["1 nuqta", 83.1, 79543], ["2 nuqta", 9.7, 9312], ["3–4 nuqta", 4.2, 3982], ["5+ nuqta", 2.2, 2103], ["Umumiy nom", 0.8, 778]] as [string, number, number][],
  multi: 16,
  /* origin of the 159 franchise brands: label, %, brands */
  origin: [["Mahalliy", 30, 48], ["Xorijiy", 64, 102], ["Aniqlanmagan", 6, 9]] as [string, number, number][],
  netNote: "Bozorda bitta nuqtali bizneslar koʻp. Franshiza uchun asosiy nomzodlar — 3 va undan koʻp nuqtali 6 085 ta brend.",
  /* value, suffix, title, text, link label, path */
  take: [
    [159, "+", "Tanlov hali kichik", "Franshiza beradigan brendlar kamida 159 ta. Sotib olishdan oldin hujjatlarni soʻrang.", "Franshizani tekshirish", "/check"],
    [30, "%", "Mahalliy brendlar oʻsmoqda", "Franshiza brendlarining 30 foizi mahalliy. Ular bozorni yaxshi biladi, lekin paketi toʻliqligini tekshiring.", "Mahalliy brendlar", "/rating"],
    [6085, "", "Kelajakdagi franshizalar", "3 va undan koʻp nuqtali 6 085 ta tarmoq bor. Ularning koʻpchiligi hali franshiza bermaydi — bu bozorning eng katta imkoniyati.", "Franchayzorlar uchun", "/services"],
  ] as [number, string, string, string, string, string][],
  meth: [
    ["Qamrov", "Butun Oʻzbekiston boʻyicha 95 718 ta faol brend va 144 584 ta savdo va xizmat nuqtasi oʻrganildi."],
    ["Davr", "Dekabr 2026 holatiga. Maʼlumotlar muntazam yangilanadi."],
    ["Faol brend", "Kamida bitta savdo yoki xizmat nuqtasi aniqlangan brend. Bir brendning barcha nuqtalari bitta brend deb sanaladi."],
    ["Tarmoq", "3 va undan koʻp nuqtasi bor brend. 5 va undan koʻp nuqtali tarmoqlar alohida koʻrsatiladi."],
    ["Franshiza brendi", "Franshiza bilan ishlashi aniqlangan brend: mahalliy, xorijiy yoki kelib chiqishi aniqlanmagan."],
    ["Eslatma", "Raqamlar “kamida” maʼnosida: yangi brendlar aniqlangani sari ular ortadi."],
  ] as [string, string][],
};

/* 95718 -> "95 718" (no-break space), 44.1 -> "44,1"; English uses 95,718 and 44.1 */
export function fnum(lang: Lang, n: number, dec = n % 1 ? 1 : 0): string {
  const [i, d] = Math.abs(n).toFixed(dec).split(".");
  const en = lang === "en";
  const g = i.replace(/\B(?=(\d{3})+(?!\d))/g, en ? "," : "\u00a0");
  return (n < 0 ? "−" : "") + g + (d ? (en ? "." : ",") + d : "");
}

export type NewsItem = { s: string; c: "news" | "articles" | "events"; d: string; t: string; x: string; h: number; tm?: string; r?: string; img?: string; v?: number; m?: number };
/* bek 2026-12-24: the news below are samples, so the section is hidden (menu, footer, home, sitemap; /news shows "coming soon").
   Put real items here and set NEWS_LIVE = true to bring it back. */
export const NEWS_LIVE = false;

export const NEWS: NewsItem[] = [
  { s: "royalti-ortacha", c: "articles", d: "2026-12-14", tm: "11:05", r: "Franchayzilarga", img: "counter", v: 2310, m: 6, t: "Royalti qancha boʻlish kerak? Sohalar boʻyicha oʻrtacha koʻrsatkichlar", x: "Umumiy ovqatlanish, taʼlim va xizmatlarda royalti va marketing yigʻimlari taqqoslandi.", h: 30 },
  { s: "audit-qanday", c: "articles", d: "2026-12-13", tm: "16:40", r: "Franchayzorlarga", img: "barista", v: 1975, m: 7, t: "Joyida audit qanday oʻtadi: bir kunlik tekshiruv ichidan", x: "Ekspertlar nuqtada nimalarni tekshiradi va franchayzor qanday tayyorlanish kerak.", h: 16 },
  { s: "tovar-belgisi", c: "articles", d: "2026-12-10", tm: "14:00", r: "Huquq", img: "guest", v: 3120, m: 5, t: "Tovar belgisini roʻyxatdan oʻtkazmasdan franshiza sotish mumkinmi?", x: "Huquqiy xavflar va roʻyxatdan oʻtkazish bosqichlari — qisqa qoʻllanma.", h: 10 },
  { s: "standart-v1", c: "news", d: "2026-11-28", tm: "12:00", r: "Standart", img: "cafe-meet", v: 5210, m: 4, t: "FSA franshiza standartining birinchi versiyasini eʼlon qildi", x: "10 ta mezon va 100 ballik baholash tizimi jamoatchilik muhokamasiga chiqarildi.", h: 12 },
  { s: "tadqiqot-2026", c: "articles", d: "2026-11-14", tm: "09:30", r: "Tadqiqot", v: 3870, m: 8, t: "Oʻzbekiston franshiza bozori 2026: asosiy xulosalar", x: "Tadqiqotdan 8 ta raqam: ichki brendlar ulushi, sohalar va hududlar boʻyicha taqsimot.", h: 25 },
  { s: "forum-dekabr", c: "events", d: "2026-12-19", tm: "15:00", v: 960, m: 2, t: "Toshkentda franchayzorlar uchun ochiq uchrashuv", x: "Standart mezonlari boʻyicha savol-javob va sertifikatlash jarayoni taqdimoti.", h: 200 },
  { s: "investor-xato", c: "articles", d: "2026-10-30", tm: "17:10", r: "Franchayzilarga", v: 6140, m: 6, t: "Franshiza sotib olishda franchayzilarning 5 ta xatosi", x: "Shartnoma, qoplanish muddati va qoʻllab-quvvatlashni qanday tekshirish kerak.", h: 340 },
  { s: "ifa", c: "news", d: "2026-10-12", tm: "13:45", r: "Standart", v: 1210, m: 4, t: "Xalqaro tajriba: IFA standartlaridan nimani oʻrganamiz", x: "Xalqaro franshiza assotsiatsiyasi amaliyoti va mahalliy bozorga moslashtirish.", h: 18 },
  { s: "seminar-paket", c: "events", d: "2026-09-25", tm: "10:00", v: 1430, m: 3, t: "Seminar: franshiza paketini qanday yigʻish kerak", x: "Operatsion qoʻllanma, brendbuk va oʻquv dasturi — amaliy seminar yozuvi.", h: 300 },
  { s: "shartnoma", c: "articles", d: "2026-09-10", tm: "11:20", r: "Huquq", img: "handshake", v: 2760, m: 7, t: "Adolatli franshiza shartnomasi: 7 ta muhim band", x: "Hudud, royalti, eksklyuzivlik va chiqish shartlari — nimaga eʼtibor berish kerak.", h: 8 },
  { s: "azolik", c: "news", d: "2026-08-29", tm: "16:00", r: "FSA", v: 880, m: 2, t: "FSA aʼzoligiga qabul boshlandi", x: "Franchayzor va franchayzilar uchun aʼzolik turlari va qabul bosqichlari.", h: 30 },
  { s: "investor-uchrashuv", c: "events", d: "2026-12-26", tm: "15:00", v: 540, m: 2, t: "Franchayzilar uchun yopiq uchrashuv: reytingdagi brendlar taqdimoti", x: "MOS-F3 va F2 darajali brendlar asoschilari bilan toʻgʻridan-toʻgʻri savol-javob.", h: 180 },
  { s: "sertifikat-taqdimot", c: "events", d: "2027-01-16", tm: "11:00", v: 310, m: 2, t: "Birinchi FSA sertifikatlarini topshirish marosimi", x: "Audit va baholashdan oʻtgan brendlarga sertifikatlar topshiriladi.", h: 200 },
];

export const QUIZ: [string, [string, number][]][] = [
  ["Brendning tovar belgisi roʻyxatdan oʻtganmi?", [["Ha, guvohnoma bor", 10], ["Ariza topshirilgan", 5], ["Yoʻq / bilmayman", 0]]],
  ["Franchayzorda nechta ishlayotgan nuqta bor?", [["5 va undan koʻp", 10], ["2–4 ta", 7], ["Faqat 1 ta", 2]]],
  ["Birinchi nuqta qancha vaqtdan beri ishlaydi?", [["3 yildan ortiq", 10], ["1–3 yil", 7], ["1 yildan kam", 2]]],
  ["Sizga bir nuqtaning daromad-xarajat (P&L) namunasi berildimi?", [["Ha, raqamlar bilan", 10], ["Faqat ogʻzaki", 3], ["Yoʻq", 0]]],
  ["Qoplanish muddati qanday asoslangan?", [["Ishlayotgan nuqtalar maʼlumoti bilan", 10], ["Taxminiy hisob", 4], ["Asoslanmagan", 0]]],
  ["Operatsion qoʻllanma (standartlar kitobi) bormi?", [["Ha, koʻrsatishdi", 10], ["Bor deyishdi, koʻrmadim", 4], ["Yoʻq", 0]]],
  ["Ochilishdan oldin oʻqitish qanday?", [["Yozma dastur va amaliyot", 10], ["Faqat ogʻzaki tushuntirish", 4], ["Koʻzda tutilmagan", 0]]],
  ["Shartnomada hudud va eksklyuzivlik yozilganmi?", [["Ha, aniq", 10], ["Qisman", 5], ["Yoʻq", 0]]],
  ["Shartnomadan chiqish shartlari aniqmi?", [["Ha", 10], ["Noaniq", 4], ["Yozilmagan", 0]]],
  ["Mavjud franchayzilar bilan gaplasha oldingizmi?", [["Ha, 2 tadan koʻp", 10], ["Bitta bilan", 5], ["Imkon berilmadi", 0]]],
];

/* Free PDFs, one per language, made by scripts/pdf (bek 2026-12-25) */
export const PDF = {
  list: (l: Lang) => `/pdf/fsa-checklist-${l}.pdf`,
  research: (l: Lang) => `/pdf/fsa-research-2026-${l}.pdf`,
  standard: (l: Lang) => `/pdf/fsa-standard-v1-${l}.pdf`,
};

/* FSA council members: [name, position, company]. The About page shows them as soon as the list is filled.
   WFC requires that most of the council are franchisors. */
export const COUNCIL: [string, string, string][] = [];
/* Executive director's name: shown on the About page once appointed */
export const DIRECTOR = "";

/* bek 2026-12-24: the Telegram channel is not ready yet, so every FSA Telegram link is hidden
   (contact, footer, home, thanks, chat helper, news). Set TELEGRAM_LIVE = true to bring them back. */
export const TELEGRAM_LIVE = false;

export const CONTACT = {
  phone: "+998 88 317-07-07", // bek 2026-12-24
  phoneHref: "tel:+998883170707",
  email: "info@fsa.uz",
  members: "members@fsa.uz",
  cert: "certification@fsa.uz",
  telegram: "@fsa_uz",
  telegramHref: "https://t.me/fsa_uz",
  instagram: "@fsa_uzbekistan",
  instagramHref: "https://www.instagram.com/fsa_uzbekistan/",
  hours: "Du–Ju, 9:00–18:00",
  /* FSA's own card on Yandex Maps (bek 2026-12-24: the address links there). Point = Shota Rustaveli 142 per Yandex. */
  mapHref: "https://yandex.uz/maps/org/franshiza_standartlari_assotsiatsiyasi/166445775733/",
  geo: [41.26265, 69.22785] as [number, number],
  social: ([
    ["Telegram", "TG", "https://t.me/fsa_uz"],
    ["Instagram", "IG", "https://www.instagram.com/fsa_uzbekistan/"], // bek 2026-12-23
    // Add FSA's other real accounts here when bek sends them (only real profile links, never bare homepages):
    // ["YouTube", "YT", "https://youtube.com/@<handle>"],
    // ["LinkedIn", "in", "https://linkedin.com/company/<handle>"], ["Facebook", "FB", "https://facebook.com/<handle>"],
  ] as [string, string, string][]).filter((s) => TELEGRAM_LIVE || s[0] !== "Telegram"),
};

/* All sample data in one language (Uzbek text is translated through lib/tx). Cached per language. */
const ALL = () => ({ CRIT, LEVELS, REGISTRY, FRANCHISES, SECTORS, SERVICES, RESEARCH, NEWS, QUIZ, CONTACT });
const CACHE: Partial<Record<Lang, ReturnType<typeof ALL>>> = {};
export function dl(lang: Lang) {
  if (!CACHE[lang]) {
    const d = loc(lang, ALL());
    CACHE[lang] = d;
  }
  return CACHE[lang]!;
}
