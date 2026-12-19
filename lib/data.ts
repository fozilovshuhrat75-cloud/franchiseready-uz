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

export const LEVELS = [
  { g: "MOS-F1", r: "85–100 ball", n: "Namunaviy", d: "Standartga toʻliq mos. Sertifikat 2 yilga beriladi.", term: "2 yil" },
  { g: "MOS-F2", r: "70–84 ball", n: "Mos", d: "Standartga mos, kichik tavsiyalar bilan. Sertifikat 1 yilga.", term: "1 yil" },
  { g: "MOS-F3", r: "50–69 ball", n: "Shartli mos", d: "6 oy ichida kamchiliklarni tuzatish sharti bilan.", term: "6 oy (shartli)" },
  { g: "—", r: "0–49 ball", n: "Mos emas", d: "Sertifikat berilmaydi, tuzatishlar rejasi taqdim etiladi.", term: "—" },
];

type RawFranchise = {
  id: string; n: string; s: string; c: string; y: number; inv: [number, number]; fee: number; roy: string;
  pay: number; loc: number; lp: number; cl: number; cs: number[]; no: string; v: string;
};

export type Franchise = RawFranchise & { sc: number; g: string; gk: "A" | "B" | "C" | "X"; gr: number; ini: string };

const RAW: RawFranchise[] = [
  { id: "choyxona-plus", n: "Choyxona Plus", s: "Umumiy ovqatlanish", c: "Toshkent", y: 2017, inv: [45, 80], fee: 8, roy: "5%", pay: 18, loc: 24, lp: 17, cl: 1, cs: [10, 14, 13, 9, 9, 9, 9, 9, 4, 5], no: "FSA-2026-001", v: "2028-11" },
  { id: "gul-beauty", n: "Gul Beauty", s: "Goʻzallik va sogʻliq", c: "Buxoro", y: 2019, inv: [20, 35], fee: 4, roy: "4%", pay: 16, loc: 15, lp: 10, cl: 0, cs: [10, 13, 12, 9, 9, 9, 9, 8, 5, 4], no: "FSA-2026-006", v: "2028-12" },
  { id: "bilim-lab", n: "Bilim Lab", s: "Taʼlim", c: "Toshkent", y: 2018, inv: [15, 30], fee: 5, roy: "7%", pay: 12, loc: 41, lp: 29, cl: 2, cs: [10, 14, 12, 9, 10, 8, 8, 8, 4, 4], no: "FSA-2026-002", v: "2028-11" },
  { id: "fitzone", n: "FitZone", s: "Goʻzallik va sogʻliq", c: "Toshkent", y: 2020, inv: [60, 120], fee: 10, roy: "6%", pay: 26, loc: 9, lp: 6, cl: 0, cs: [10, 12, 11, 8, 8, 9, 8, 7, 4, 4], no: "FSA-2026-008", v: "2027-12" },
  { id: "somsa-house", n: "Somsa House", s: "Umumiy ovqatlanish", c: "Samarqand", y: 2016, inv: [25, 40], fee: 5, roy: "4%", pay: 14, loc: 33, lp: 30, cl: 4, cs: [9, 13, 10, 8, 7, 8, 8, 8, 4, 4], no: "FSA-2026-003", v: "2027-11" },
  { id: "kids-english", n: "Kids English", s: "Taʼlim", c: "Fargʻona", y: 2019, inv: [10, 18], fee: 3, roy: "$200 / oy", pay: 10, loc: 18, lp: 12, cl: 1, cs: [8, 12, 10, 8, 9, 8, 7, 8, 3, 3], no: "FSA-2026-004", v: "2027-11" },
  { id: "toza-servis", n: "Toza Servis", s: "Xizmatlar", c: "Toshkent", y: 2020, inv: [8, 15], fee: 2, roy: "5%", pay: 9, loc: 11, lp: 7, cl: 1, cs: [10, 11, 9, 7, 8, 8, 7, 8, 2, 2], no: "FSA-2026-005", v: "2027-12" },
  { id: "lavash-express", n: "Lavash Express", s: "Umumiy ovqatlanish", c: "Andijon", y: 2021, inv: [18, 28], fee: 4, roy: "5%", pay: 15, loc: 7, lp: 4, cl: 1, cs: [8, 9, 8, 6, 6, 7, 7, 7, 3, 3], no: "FSA-2026-009", v: "2027-06" },
  { id: "non-market", n: "Non Market", s: "Chakana savdo", c: "Namangan", y: 2018, inv: [30, 55], fee: 6, roy: "3%", pay: 22, loc: 12, lp: 11, cl: 3, cs: [9, 10, 8, 6, 6, 6, 7, 6, 3, 2], no: "FSA-2026-007", v: "2027-06" },
  { id: "smart-robotics", n: "Smart Robotics", s: "Taʼlim", c: "Toshkent", y: 2022, inv: [12, 20], fee: 4, roy: "8%", pay: 14, loc: 5, lp: 2, cl: 0, cs: [5, 8, 6, 5, 7, 6, 5, 6, 2, 1], no: "FSA-2026-010", v: "2027-06" },
  { id: "burger-point", n: "Burger Point", s: "Umumiy ovqatlanish", c: "Toshkent", y: 2023, inv: [35, 60], fee: 12, roy: "6%", pay: 30, loc: 3, lp: 1, cl: 1, cs: [4, 6, 3, 4, 4, 4, 4, 3, 2, 1], no: "", v: "" },
];

/** FSA levels are named MOS-F1/F2/F3 (bek, 2026-12-18); gk keeps A/B/C/X as the internal key for styles and URL filters */
export const GRADE_NAME = { A: "MOS-F1", B: "MOS-F2", C: "MOS-F3", X: "—" } as const;

export const FRANCHISES: Franchise[] = RAW.map((f) => {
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
}).sort((a, b) => b.sc - a.sc);

export const SECTORS = [...new Set(FRANCHISES.map((f) => f.s))];
const THOUSAND: Record<Lang, string> = { uz: " ming", ru: " тыс.", en: "k" };
export const usd = (a: [number, number], lang: Lang = "uz") => `$${a[0]}–${a[1]}${THOUSAND[lang]}`;
export const usdOne = (v: number, lang: Lang = "uz") => `$${v}${THOUSAND[lang]}`;
export const levelOf = (f: Franchise, lang: Lang = "uz") => dl(lang).LEVELS["ABCX".indexOf(f.gk)];
export const getFranchise = (id: string, lang: Lang = "uz") => dl(lang).FRANCHISES.find((f) => f.id === id);

export const SERVICES = [
  { id: "cert", icon: "cert", t: "Franshiza sertifikatlash", d: "Brendni FSA standartining 10 mezoni boʻyicha baholaymiz va mos kelsa, sertifikat beramiz.", who: "Franshiza sotayotgan yoki sotmoqchi boʻlgan brendlar", res: "FSA sertifikati, ball va daraja, reytingga kiritish", time: "3–4 hafta" },
  { id: "audit", icon: "audit", t: "Franshizani audit qilish", d: "Franshiza paketi, shartnoma va iqtisodiy modelni tekshirib, kamchiliklar roʻyxatini beramiz.", who: "Franshiza paketini tayyorlagan franchayzorlar", res: "Yozma xulosa va tuzatishlar boʻyicha reja", time: "2–3 hafta" },
  { id: "cons", icon: "talk", t: "Franchayzorlar uchun konsultatsiya", d: "Biznesni franshizaga tayyorlash: model, qoʻllanmalar, narx siyosati, shartnoma.", who: "Biznesini franshiza qilmoqchi boʻlgan kompaniyalar", res: "Franshizaga tayyorlik rejasi va hujjatlar roʻyxati", time: "1–6 hafta" },
  { id: "inv", icon: "search", t: "Franchayzilar uchun franshiza tekshiruvi", d: "Sotib olishdan oldin tanlangan franshizani mustaqil tekshiramiz.", who: "Franshiza sotib olmoqchi boʻlgan franchayzilar", res: "Xavflar roʻyxati va «olish / olmaslik» boʻyicha tavsiya", time: "5–10 ish kuni" },
  { id: "edu", icon: "learn", t: "Taʼlim va seminarlar", d: "Franchayzor va franchayzilar uchun amaliy seminarlar va yopiq dasturlar.", who: "Jamoalar, franchayzilar, boshlovchi franchayzorlar", res: "Sertifikatli kurs va amaliy materiallar", time: "1 kundan 4 haftagacha" },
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
    [6085, "", "Kelajakdagi franshizalar", "3 va undan koʻp nuqtali 6 085 ta tarmoq bor. Ularning koʻpchiligi hali franshiza bermaydi — bu bozorning eng katta imkoniyati.", "Franshizachilar uchun", "/services"],
  ] as [number, string, string, string, string, string][],
  meth: [
    ["Qamrov", "Butun Oʻzbekiston boʻyicha 95 718 ta faol brend va 144 584 ta savdo va xizmat nuqtasi oʻrganildi."],
    ["Davr", "Dekabr 2026 holatiga. Maʼlumotlar muntazam yangilanadi."],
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
export const NEWS: NewsItem[] = [
  { s: "reyting-dekabr", c: "news", d: "2026-12-14", tm: "18:20", r: "Reyting", img: "cafe-wide", v: 4820, m: 3, t: "Dekabr reytingi: 3 ta brend MOS-F1 darajaga koʻtarildi", x: "Yangi audit natijalari bilan reyting yangilandi: kim oʻsdi, kim tushdi va nima uchun.", h: 22 },
  { s: "royalti-ortacha", c: "articles", d: "2026-12-14", tm: "11:05", r: "Franchayzilarga", img: "counter", v: 2310, m: 6, t: "Royalti qancha boʻlish kerak? Sohalar boʻyicha oʻrtacha koʻrsatkichlar", x: "Umumiy ovqatlanish, taʼlim va xizmatlarda royalti va marketing yigʻimlari taqqoslandi.", h: 30 },
  { s: "audit-qanday", c: "articles", d: "2026-12-13", tm: "16:40", r: "Franchayzorlarga", img: "barista", v: 1975, m: 7, t: "Joyida audit qanday oʻtadi: bir kunlik tekshiruv ichidan", x: "Ekspertlar nuqtada nimalarni tekshiradi va franchayzor qanday tayyorlanish kerak.", h: 16 },
  { s: "hududlar-osish", c: "news", d: "2026-12-13", tm: "10:15", r: "Bozor", img: "cafe-serve", v: 1540, m: 2, t: "Viloyatlarda franshiza nuqtalari ulushi 31% ga yetdi", x: "Toshkentdan tashqarida eng tez oʻsayotgan sohalar — taʼlim va qahvaxonalar.", h: 24 },
  { s: "tovar-belgisi", c: "articles", d: "2026-12-10", tm: "14:00", r: "Huquq", img: "guest", v: 3120, m: 5, t: "Tovar belgisini roʻyxatdan oʻtkazmasdan franshiza sotish mumkinmi?", x: "Huquqiy xavflar va roʻyxatdan oʻtkazish bosqichlari — qisqa qoʻllanma.", h: 10 },
  { s: "standart-v1", c: "news", d: "2026-11-28", tm: "12:00", r: "Standart", img: "cafe-meet", v: 5210, m: 4, t: "FSA franshiza standartining birinchi versiyasini eʼlon qildi", x: "10 ta mezon va 100 ballik baholash tizimi jamoatchilik muhokamasiga chiqarildi.", h: 12 },
  { s: "tadqiqot-2026", c: "articles", d: "2026-11-14", tm: "09:30", r: "Tadqiqot", v: 3870, m: 8, t: "Oʻzbekiston franshiza bozori 2026: asosiy xulosalar", x: "Tadqiqotdan 8 ta raqam: ichki brendlar ulushi, sohalar va hududlar boʻyicha taqsimot.", h: 25 },
  { s: "forum-dekabr", c: "events", d: "2026-12-19", tm: "15:00", v: 960, m: 2, t: "Toshkentda franchayzorlar uchun ochiq uchrashuv", x: "Standart mezonlari boʻyicha savol-javob va sertifikatlash jarayoni taqdimoti.", h: 200 },
  { s: "investor-xato", c: "articles", d: "2026-10-30", tm: "17:10", r: "Franchayzilarga", v: 6140, m: 6, t: "Franshiza sotib olishda franchayzilarning 5 ta xatosi", x: "Shartnoma, qoplanish muddati va qoʻllab-quvvatlashni qanday tekshirish kerak.", h: 340 },
  { s: "ifa", c: "news", d: "2026-10-12", tm: "13:45", r: "Standart", v: 1210, m: 4, t: "Xalqaro tajriba: IFA standartlaridan nimani oʻrganamiz", x: "Xalqaro franshiza assotsiatsiyasi amaliyoti va mahalliy bozorga moslashtirish.", h: 18 },
  { s: "seminar-paket", c: "events", d: "2026-09-25", tm: "10:00", v: 1430, m: 3, t: "Seminar: franshiza paketini qanday yigʻish kerak", x: "Operatsion qoʻllanma, brendbuk va oʻquv dasturi — amaliy seminar yozuvi.", h: 300 },
  { s: "shartnoma", c: "articles", d: "2026-09-10", tm: "11:20", r: "Huquq", img: "handshake", v: 2760, m: 7, t: "Adolatli franshiza shartnomasi: 7 ta muhim band", x: "Hudud, royalti, eksklyuzivlik va chiqish shartlari — nimaga eʼtibor berish kerak.", h: 8 },
  { s: "azolik", c: "news", d: "2026-08-29", tm: "16:00", r: "FSA", v: 880, m: 2, t: "FSA aʼzoligiga qabul boshlandi", x: "Franchayzor va franchayzilar uchun aʼzolik turlari va qabul bosqichlari.", h: 30 },
  { s: "investor-uchrashuv", c: "events", d: "2026-12-26", tm: "15:00", v: 540, m: 2, t: "Franchayzilar uchun yopiq uchrashuv: reytingdagi brendlar taqdimoti", x: "MOS-F1 va F2 darajali brendlar asoschilari bilan toʻgʻridan-toʻgʻri savol-javob.", h: 180 },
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

/** inFran website: bek asked the About-page inFran mention to link there (2026-12-18). Confirm the exact address with bek. */
export const INFRAN_URL = "https://in-fran.com";

export const CONTACT = {
  phone: "+998 71 555-00-00",
  phoneHref: "tel:+998715550000",
  email: "info@fsa.uz",
  members: "members@fsa.uz",
  cert: "certification@fsa.uz",
  telegram: "@fsa_uz",
  telegramHref: "https://t.me/fsa_uz",
  hours: "Du–Ju, 9:00–18:00",
  social: [
    ["Telegram", "TG", "https://t.me/fsa_uz"],
    // Add FSA's real accounts here when bek sends them (only real profile links, never bare homepages):
    // ["Instagram", "IG", "https://instagram.com/<handle>"], ["YouTube", "YT", "https://youtube.com/@<handle>"],
    // ["LinkedIn", "in", "https://linkedin.com/company/<handle>"], ["Facebook", "FB", "https://facebook.com/<handle>"],
  ] as [string, string, string][],
};

/* All sample data in one language (Uzbek text is translated through lib/tx). Cached per language. */
const ALL = () => ({ CRIT, LEVELS, FRANCHISES, SECTORS, SERVICES, RESEARCH, NEWS, QUIZ, CONTACT });
const CACHE: Partial<Record<Lang, ReturnType<typeof ALL>>> = {};
export function dl(lang: Lang) {
  if (!CACHE[lang]) {
    const d = loc(lang, ALL());
    d.FRANCHISES = d.FRANCHISES.map((f) => ({ ...f, ini: f.n.split(" ").map((w) => w[0]).join("").slice(0, 2) }));
    CACHE[lang] = d;
  }
  return CACHE[lang]!;
}
