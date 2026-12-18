// NAMUNA MA'LUMOT: barcha brendlar, ballar, raqamlar va yangiliklar shartli.
// Haqiqiy ma'lumot CMS / admin paneldan keladi (TZ 4.3).

import type { Lang } from "./i18n";
import { loc } from "./tx";

export type Criterion = { t: string; w: number; d: string; l: string[] };

export const CRIT: Criterion[] = [
  { t: "Brend va huquqiy himoya", w: 10, d: "Tovar belgisi röyxatdan ötgan, franşiza beriş huquqi aniq.", l: ["Tovar belgisi guvohnomasi (Özbekiston)", "Brend egasining franşiza beriş huquqi", "Oçiq sud nizolari yöqligi"] },
  { t: "Biznes modelning isboti", w: 15, d: "Model kamida 2 ta filialda va 1 yildan ortiq vaqt işlab, natija körsatgan.", l: ["Kamida 2 ta işlayotgan nuqta", "12 oydan ortiq faoliyat tarixi", "Kamida bitta filial foydada"] },
  { t: "Moliyaviy şaffoflik", w: 15, d: "Françayziga daromad, xarajat va qoplaniş muddati haqida tasdiqlangan maʼlumot beriladi.", l: ["Bir nuqtaning P&L namunasi", "Investitsiya hajmi va tarkibi", "Qoplaniş muddatining hisob-kitobi"] },
  { t: "Franşiza paketi va qöllanmalar", w: 10, d: "Operatsion qöllanma, standartlar kitobi va brendbuk tayyor.", l: ["Operatsion qöllanma (brendbuk, standartlar)", "Nuqtani oçiş böyiça reja", "Yetkazib beruvçilar röyxati"] },
  { t: "Öqitiş tizimi", w: 10, d: "Françayzi jamoasi uçun boşlanğiç va doimiy öqitiş mavjud.", l: ["Boşlanğiç öquv dasturi", "Xodimlar uçun materiallar", "Bilimni tekşiriş tartibi"] },
  { t: "Qöllab-quvvatlaş", w: 10, d: "Oçilişdan keyin ham marketing, operatsion va IT yordam beriladi.", l: ["Oçilişda joyida yordam", "Masʼul menejer (account manager)", "Javob beriş muddati belgilangan"] },
  { t: "Adolatli şartnoma", w: 10, d: "Şartnoma ikki tomon huquqlarini muvozanatda saqlaydi, çiqiş şartlari aniq.", l: ["Hudud va eksklyuzivlik aniq", "Royalti va tölovlar yozilgan", "Şartnomani bekor qiliş tartibi"] },
  { t: "Investitsiya va iqtisodiyot", w: 10, d: "Investitsiya va qoplaniş muddati real va bozor uçun asosli.", l: ["Oçiq pauşal va royalti", "Qoplaniş muddati böyiça real maʼlumot", "Aylanma mablağ hisobga olingan"] },
  { t: "Marketing tizimi", w: 5, d: "Markaziy marketing va françayzi uçun lokal marketing vositalari bor.", l: ["Marketing fondi qoidalari", "Lokal marketing töplami", "Raqamli kanallar"] },
  { t: "Hisobot va nazorat", w: 5, d: "Sifat nazorati va hisobot tizimi muntazam işlaydi.", l: ["Muntazam audit (mystery shopper)", "Yagona hisobot tizimi", "Sifat körsatkiçlari"] },
];

export const LEVELS = [
  { g: "MOS-F1", r: "85–100 ball", n: "Namunaviy", d: "Standartga töliq mos. Sertifikat 2 yilga beriladi.", term: "2 yil" },
  { g: "MOS-F2", r: "70–84 ball", n: "Mos", d: "Standartga mos, kiçik tavsiyalar bilan. Sertifikat 1 yilga.", term: "1 yil" },
  { g: "MOS-F3", r: "50–69 ball", n: "Şartli mos", d: "6 oy içida kamçiliklarni tuzatiş şarti bilan.", term: "6 oy (şartli)" },
  { g: "—", r: "0–49 ball", n: "Mos emas", d: "Sertifikat berilmaydi, tuzatişlar rejasi taqdim etiladi.", term: "—" },
];

type RawFranchise = {
  id: string; n: string; s: string; c: string; y: number; inv: [number, number]; fee: number; roy: string;
  pay: number; loc: number; lp: number; cl: number; cs: number[]; no: string; v: string;
};

export type Franchise = RawFranchise & { sc: number; g: string; gk: "A" | "B" | "C" | "X"; gr: number; ini: string };

const RAW: RawFranchise[] = [
  { id: "choyxona-plus", n: "Çoyxona Plus", s: "Umumiy ovqatlaniş", c: "Toşkent", y: 2017, inv: [45, 80], fee: 8, roy: "5%", pay: 18, loc: 24, lp: 17, cl: 1, cs: [10, 14, 13, 9, 9, 9, 9, 9, 4, 5], no: "FSA-2026-001", v: "2028-11" },
  { id: "gul-beauty", n: "Gul Beauty", s: "Gözallik va soğliq", c: "Buxoro", y: 2019, inv: [20, 35], fee: 4, roy: "4%", pay: 16, loc: 15, lp: 10, cl: 0, cs: [10, 13, 12, 9, 9, 9, 9, 8, 5, 4], no: "FSA-2026-006", v: "2028-12" },
  { id: "bilim-lab", n: "Bilim Lab", s: "Taʼlim", c: "Toşkent", y: 2018, inv: [15, 30], fee: 5, roy: "7%", pay: 12, loc: 41, lp: 29, cl: 2, cs: [10, 14, 12, 9, 10, 8, 8, 8, 4, 4], no: "FSA-2026-002", v: "2028-11" },
  { id: "fitzone", n: "FitZone", s: "Gözallik va soğliq", c: "Toşkent", y: 2020, inv: [60, 120], fee: 10, roy: "6%", pay: 26, loc: 9, lp: 6, cl: 0, cs: [10, 12, 11, 8, 8, 9, 8, 7, 4, 4], no: "FSA-2026-008", v: "2027-12" },
  { id: "somsa-house", n: "Somsa House", s: "Umumiy ovqatlaniş", c: "Samarqand", y: 2016, inv: [25, 40], fee: 5, roy: "4%", pay: 14, loc: 33, lp: 30, cl: 4, cs: [9, 13, 10, 8, 7, 8, 8, 8, 4, 4], no: "FSA-2026-003", v: "2027-11" },
  { id: "kids-english", n: "Kids English", s: "Taʼlim", c: "Farğona", y: 2019, inv: [10, 18], fee: 3, roy: "$200 / oy", pay: 10, loc: 18, lp: 12, cl: 1, cs: [8, 12, 10, 8, 9, 8, 7, 8, 3, 3], no: "FSA-2026-004", v: "2027-11" },
  { id: "toza-servis", n: "Toza Servis", s: "Xizmatlar", c: "Toşkent", y: 2020, inv: [8, 15], fee: 2, roy: "5%", pay: 9, loc: 11, lp: 7, cl: 1, cs: [10, 11, 9, 7, 8, 8, 7, 8, 2, 2], no: "FSA-2026-005", v: "2027-12" },
  { id: "lavash-express", n: "Lavaş Express", s: "Umumiy ovqatlaniş", c: "Andijon", y: 2021, inv: [18, 28], fee: 4, roy: "5%", pay: 15, loc: 7, lp: 4, cl: 1, cs: [8, 9, 8, 6, 6, 7, 7, 7, 3, 3], no: "FSA-2026-009", v: "2027-06" },
  { id: "non-market", n: "Non Market", s: "Çakana savdo", c: "Namangan", y: 2018, inv: [30, 55], fee: 6, roy: "3%", pay: 22, loc: 12, lp: 11, cl: 3, cs: [9, 10, 8, 6, 6, 6, 7, 6, 3, 2], no: "FSA-2026-007", v: "2027-06" },
  { id: "smart-robotics", n: "Smart Robotics", s: "Taʼlim", c: "Toşkent", y: 2022, inv: [12, 20], fee: 4, roy: "8%", pay: 14, loc: 5, lp: 2, cl: 0, cs: [5, 8, 6, 5, 7, 6, 5, 6, 2, 1], no: "FSA-2026-010", v: "2027-06" },
  { id: "burger-point", n: "Burger Point", s: "Umumiy ovqatlaniş", c: "Toşkent", y: 2023, inv: [35, 60], fee: 12, roy: "6%", pay: 30, loc: 3, lp: 1, cl: 1, cs: [4, 6, 3, 4, 4, 4, 4, 3, 2, 1], no: "", v: "" },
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
  { id: "cert", icon: "cert", t: "Franşiza sertifikatlaş", d: "Brendni FSA standartining 10 mezoni böyiça baholaymiz va mos kelsa, sertifikat beramiz.", who: "Franşiza sotayotgan yoki sotmoqçi bölgan brendlar", res: "FSA sertifikati, ball va daraja, reytingga kiritiş", time: "3–4 hafta" },
  { id: "audit", icon: "audit", t: "Franşizani audit qiliş", d: "Franşiza paketi, şartnoma va iqtisodiy modelni tekşirib, kamçiliklar röyxatini beramiz.", who: "Franşiza paketini tayyorlagan françayzorlar", res: "Yozma xulosa va tuzatişlar böyiça reja", time: "2–3 hafta" },
  { id: "cons", icon: "talk", t: "Françayzorlar uçun konsultatsiya", d: "Biznesni franşizaga tayyorlaş: model, qöllanmalar, narx siyosati, şartnoma.", who: "Biznesini franşiza qilmoqçi bölgan kompaniyalar", res: "Franşizaga tayyorlik rejasi va hujjatlar röyxati", time: "1–6 hafta" },
  { id: "inv", icon: "search", t: "Françayzilar uçun franşiza tekşiruvi", d: "Sotib olişdan oldin tanlangan franşizani mustaqil tekşiramiz.", who: "Franşiza sotib olmoqçi bölgan françayzilar", res: "Xavflar röyxati va «oliş / olmaslik» böyiça tavsiya", time: "5–10 iş kuni" },
  { id: "edu", icon: "learn", t: "Taʼlim va seminarlar", d: "Françayzor va françayzilar uçun amaliy seminarlar va yopiq dasturlar.", who: "Jamoalar, françayzilar, boşlovçi françayzorlar", res: "Sertifikatli kurs va amaliy materiallar", time: "1 kundan 4 haftagaça" },
];

export const RESEARCH = {
  year: 2026,
  summary:
    "Özbekiston franşiza bozori tez ösmoqda: içki brendlar soni xorijiy brendlardan oşib ketdi, lekin ularning faqat bir qismi standart franşiza paketiga ega. Eng faol sohalar — umumiy ovqatlaniş, taʼlim va xizmatlar.",
  kpis: [
    ["412", "faol franşiza brendi", 1], ["58%", "içki (mahalliy) brendlar", 0], ["137", "franşizaga tayyor brendlar", 0], ["64%", "2+ filialli brendlar", 0],
    ["3 200+", "franşiza nuqtalari", 0], ["31%", "Toşkentdan taşqaridagi nuqtalar", 0], ["18 oy", "örtaça qoplaniş muddati", 0], ["+24%", "brendlar soni, yillik ösiş", 1],
  ] as [string, string, number][],
  sectors: [["Umumiy ovqatlaniş", 38], ["Taʼlim", 17], ["Xizmatlar", 14], ["Çakana savdo", 12], ["Gözallik va soğliq", 10], ["Boşqa", 9]] as [string, number][],
  branches: [["1 nuqta", 36], ["2–5 nuqta", 34], ["6–20 nuqta", 21], ["20+ nuqta", 9]] as [string, number][],
  years: [["2021", 182], ["2022", 226], ["2023", 271], ["2024", 318], ["2025", 332], ["2026", 412]] as [string, number][],
};

export type NewsItem = { s: string; c: "news" | "articles" | "events"; d: string; t: string; x: string; h: number; tm?: string; r?: string; img?: string; v?: number; m?: number };
export const NEWS: NewsItem[] = [
  { s: "reyting-dekabr", c: "news", d: "2026-12-14", tm: "18:20", r: "Reyting", img: "cafe-wide", v: 4820, m: 3, t: "Dekabr reytingi: 3 ta brend MOS-F1 darajaga kötarildi", x: "Yangi audit natijalari bilan reyting yangilandi: kim ösdi, kim tuşdi va nima uçun.", h: 22 },
  { s: "royalti-ortacha", c: "articles", d: "2026-12-14", tm: "11:05", r: "Françayzilarga", img: "counter", v: 2310, m: 6, t: "Royalti qança böliş kerak? Sohalar böyiça örtaça körsatkiçlar", x: "Umumiy ovqatlaniş, taʼlim va xizmatlarda royalti va marketing yiğimlari taqqoslandi.", h: 30 },
  { s: "audit-qanday", c: "articles", d: "2026-12-13", tm: "16:40", r: "Françayzorlarga", img: "barista", v: 1975, m: 7, t: "Joyida audit qanday ötadi: bir kunlik tekşiruv içidan", x: "Ekspertlar nuqtada nimalarni tekşiradi va françayzor qanday tayyorlaniş kerak.", h: 16 },
  { s: "hududlar-osish", c: "news", d: "2026-12-13", tm: "10:15", r: "Bozor", img: "cafe-serve", v: 1540, m: 2, t: "Viloyatlarda franşiza nuqtalari uluşi 31% ga yetdi", x: "Toşkentdan taşqarida eng tez ösayotgan sohalar — taʼlim va qahvaxonalar.", h: 24 },
  { s: "tovar-belgisi", c: "articles", d: "2026-12-10", tm: "14:00", r: "Huquq", img: "guest", v: 3120, m: 5, t: "Tovar belgisini röyxatdan ötkazmasdan franşiza sotiş mumkinmi?", x: "Huquqiy xavflar va röyxatdan ötkaziş bosqiçlari — qisqa qöllanma.", h: 10 },
  { s: "standart-v1", c: "news", d: "2026-11-28", tm: "12:00", r: "Standart", img: "cafe-meet", v: 5210, m: 4, t: "FSA franşiza standartining birinçi versiyasini eʼlon qildi", x: "10 ta mezon va 100 ballik baholaş tizimi jamoatçilik muhokamasiga çiqarildi.", h: 12 },
  { s: "tadqiqot-2026", c: "articles", d: "2026-11-14", tm: "09:30", r: "Tadqiqot", v: 3870, m: 8, t: "Özbekiston franşiza bozori 2026: asosiy xulosalar", x: "Tadqiqotdan 8 ta raqam: içki brendlar uluşi, sohalar va hududlar böyiça taqsimot.", h: 25 },
  { s: "forum-dekabr", c: "events", d: "2026-12-19", tm: "15:00", v: 960, m: 2, t: "Toşkentda françayzorlar uçun oçiq uçraşuv", x: "Standart mezonlari böyiça savol-javob va sertifikatlaş jarayoni taqdimoti.", h: 200 },
  { s: "investor-xato", c: "articles", d: "2026-10-30", tm: "17:10", r: "Françayzilarga", v: 6140, m: 6, t: "Franşiza sotib olişda françayzilarning 5 ta xatosi", x: "Şartnoma, qoplaniş muddati va qöllab-quvvatlaşni qanday tekşiriş kerak.", h: 340 },
  { s: "ifa", c: "news", d: "2026-10-12", tm: "13:45", r: "Standart", v: 1210, m: 4, t: "Xalqaro tajriba: IFA standartlaridan nimani örganamiz", x: "Xalqaro franşiza assotsiatsiyasi amaliyoti va mahalliy bozorga moslaştiriş.", h: 18 },
  { s: "seminar-paket", c: "events", d: "2026-09-25", tm: "10:00", v: 1430, m: 3, t: "Seminar: franşiza paketini qanday yiğiş kerak", x: "Operatsion qöllanma, brendbuk va öquv dasturi — amaliy seminar yozuvi.", h: 300 },
  { s: "shartnoma", c: "articles", d: "2026-09-10", tm: "11:20", r: "Huquq", img: "handshake", v: 2760, m: 7, t: "Adolatli franşiza şartnomasi: 7 ta muhim band", x: "Hudud, royalti, eksklyuzivlik va çiqiş şartlari — nimaga eʼtibor beriş kerak.", h: 8 },
  { s: "azolik", c: "news", d: "2026-08-29", tm: "16:00", r: "FSA", v: 880, m: 2, t: "FSA aʼzoligiga qabul boşlandi", x: "Françayzor va françayzilar uçun aʼzolik turlari va qabul bosqiçlari.", h: 30 },
  { s: "investor-uchrashuv", c: "events", d: "2026-12-26", tm: "15:00", v: 540, m: 2, t: "Françayzilar uçun yopiq uçraşuv: reytingdagi brendlar taqdimoti", x: "MOS-F1 va F2 darajali brendlar asosçilari bilan töğridan-töğri savol-javob.", h: 180 },
  { s: "sertifikat-taqdimot", c: "events", d: "2027-01-16", tm: "11:00", v: 310, m: 2, t: "Birinçi FSA sertifikatlarini topşiriş marosimi", x: "Audit va baholaşdan ötgan brendlarga sertifikatlar topşiriladi.", h: 200 },
];

export const QUIZ: [string, [string, number][]][] = [
  ["Brendning tovar belgisi röyxatdan ötganmi?", [["Ha, guvohnoma bor", 10], ["Ariza topşirilgan", 5], ["Yöq / bilmayman", 0]]],
  ["Françayzorda neçta işlayotgan nuqta bor?", [["5 va undan köp", 10], ["2–4 ta", 7], ["Faqat 1 ta", 2]]],
  ["Birinçi nuqta qança vaqtdan beri işlaydi?", [["3 yildan ortiq", 10], ["1–3 yil", 7], ["1 yildan kam", 2]]],
  ["Sizga bir nuqtaning daromad-xarajat (P&L) namunasi berildimi?", [["Ha, raqamlar bilan", 10], ["Faqat oğzaki", 3], ["Yöq", 0]]],
  ["Qoplaniş muddati qanday asoslangan?", [["Işlayotgan nuqtalar maʼlumoti bilan", 10], ["Taxminiy hisob", 4], ["Asoslanmagan", 0]]],
  ["Operatsion qöllanma (standartlar kitobi) bormi?", [["Ha, körsatişdi", 10], ["Bor deyişdi, körmadim", 4], ["Yöq", 0]]],
  ["Oçilişdan oldin öqitiş qanday?", [["Yozma dastur va amaliyot", 10], ["Faqat oğzaki tuşuntiriş", 4], ["Közda tutilmagan", 0]]],
  ["Şartnomada hudud va eksklyuzivlik yozilganmi?", [["Ha, aniq", 10], ["Qisman", 5], ["Yöq", 0]]],
  ["Şartnomadan çiqiş şartlari aniqmi?", [["Ha", 10], ["Noaniq", 4], ["Yozilmagan", 0]]],
  ["Mavjud françayzilar bilan gaplaşa oldingizmi?", [["Ha, 2 tadan köp", 10], ["Bitta bilan", 5], ["Imkon berilmadi", 0]]],
];

/** inFran website: bek asked the About-page inFran mention to link there (2026-12-18). Confirm the exact address with bek. */
export const INFRAN_URL = "https://t.me/inFran_officiall";

export const CONTACT = {
  phone: "+998 71 555-00-00",
  phoneHref: "tel:+998715550000",
  email: "info@fsa.uz",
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
