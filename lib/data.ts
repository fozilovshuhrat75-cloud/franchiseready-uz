// NAMUNA MA'LUMOT: barcha brendlar, ballar, raqamlar va yangiliklar shartli.
// Haqiqiy ma'lumot CMS / admin paneldan keladi (TZ 4.3).

export type Criterion = { t: string; w: number; d: string; l: string[] };

export const CRIT: Criterion[] = [
  { t: "Brend va huquqiy himoya", w: 10, d: "Tovar belgisi ro'yxatdan o'tgan, franshiza berish huquqi aniq.", l: ["Tovar belgisi guvohnomasi (O'zbekiston)", "Brend egasining franshiza berish huquqi", "Ochiq sud nizolari yo'qligi"] },
  { t: "Biznes modelning isboti", w: 15, d: "Model kamida 2 ta filialda va 1 yildan ortiq vaqt ishlab, natija ko'rsatgan.", l: ["Kamida 2 ta ishlayotgan nuqta", "12 oydan ortiq faoliyat tarixi", "Kamida bitta filial foydada"] },
  { t: "Moliyaviy shaffoflik", w: 15, d: "Investorga daromad, xarajat va qoplanish muddati haqida tasdiqlangan ma'lumot beriladi.", l: ["Bir nuqtaning P&L namunasi", "Investitsiya hajmi va tarkibi", "Qoplanish muddatining hisob-kitobi"] },
  { t: "Franshiza paketi va qo'llanmalar", w: 10, d: "Operatsion qo'llanma, standartlar kitobi va brendbuk tayyor.", l: ["Operatsion qo'llanma (brendbuk, standartlar)", "Nuqtani ochish bo'yicha reja", "Yetkazib beruvchilar ro'yxati"] },
  { t: "O'qitish tizimi", w: 10, d: "Franchayzi jamoasi uchun boshlang'ich va doimiy o'qitish mavjud.", l: ["Boshlang'ich o'quv dasturi", "Xodimlar uchun materiallar", "Bilimni tekshirish tartibi"] },
  { t: "Qo'llab-quvvatlash", w: 10, d: "Ochilishdan keyin ham marketing, operatsion va IT yordam beriladi.", l: ["Ochilishda joyida yordam", "Mas'ul menejer (account manager)", "Javob berish muddati belgilangan"] },
  { t: "Adolatli shartnoma", w: 10, d: "Shartnoma ikki tomon huquqlarini muvozanatda saqlaydi, chiqish shartlari aniq.", l: ["Hudud va eksklyuzivlik aniq", "Royalti va to'lovlar yozilgan", "Shartnomani bekor qilish tartibi"] },
  { t: "Investitsiya va iqtisodiyot", w: 10, d: "Investitsiya va qoplanish muddati real va bozor uchun asosli.", l: ["Ochiq paushal va royalti", "Qoplanish muddati bo'yicha real ma'lumot", "Aylanma mablag' hisobga olingan"] },
  { t: "Marketing tizimi", w: 5, d: "Markaziy marketing va franchayzi uchun lokal marketing vositalari bor.", l: ["Marketing fondi qoidalari", "Lokal marketing to'plami", "Raqamli kanallar"] },
  { t: "Hisobot va nazorat", w: 5, d: "Sifat nazorati va hisobot tizimi muntazam ishlaydi.", l: ["Muntazam audit (mystery shopper)", "Yagona hisobot tizimi", "Sifat ko'rsatkichlari"] },
];

export const LEVELS = [
  { g: "A", r: "85–100 ball", n: "Namunaviy", d: "Standartga to'liq mos. Sertifikat 2 yilga beriladi.", term: "2 yil" },
  { g: "B", r: "70–84 ball", n: "Mos", d: "Standartga mos, kichik tavsiyalar bilan. Sertifikat 1 yilga.", term: "1 yil" },
  { g: "C", r: "50–69 ball", n: "Shartli mos", d: "6 oy ichida kamchiliklarni tuzatish sharti bilan.", term: "6 oy (shartli)" },
  { g: "—", r: "0–49 ball", n: "Mos emas", d: "Sertifikat berilmaydi, tuzatishlar rejasi taqdim etiladi.", term: "—" },
];

type RawFranchise = {
  id: string; n: string; s: string; c: string; y: number; inv: [number, number]; fee: number; roy: string;
  pay: number; loc: number; lp: number; cl: number; cs: number[]; no: string; v: string;
};

export type Franchise = RawFranchise & { sc: number; g: string; gk: "A" | "B" | "C" | "X"; gr: number; ini: string };

const RAW: RawFranchise[] = [
  { id: "choyxona-plus", n: "Choyxona Plus", s: "Umumiy ovqatlanish", c: "Toshkent", y: 2017, inv: [45, 80], fee: 8, roy: "5%", pay: 18, loc: 24, lp: 17, cl: 1, cs: [10, 14, 13, 9, 9, 9, 9, 9, 4, 5], no: "FSA-2026-001", v: "2028-11" },
  { id: "gul-beauty", n: "Gul Beauty", s: "Go'zallik va sog'liq", c: "Buxoro", y: 2019, inv: [20, 35], fee: 4, roy: "4%", pay: 16, loc: 15, lp: 10, cl: 0, cs: [10, 13, 12, 9, 9, 9, 9, 8, 5, 4], no: "FSA-2026-006", v: "2028-12" },
  { id: "bilim-lab", n: "Bilim Lab", s: "Ta'lim", c: "Toshkent", y: 2018, inv: [15, 30], fee: 5, roy: "7%", pay: 12, loc: 41, lp: 29, cl: 2, cs: [10, 14, 12, 9, 10, 8, 8, 8, 4, 4], no: "FSA-2026-002", v: "2028-11" },
  { id: "fitzone", n: "FitZone", s: "Go'zallik va sog'liq", c: "Toshkent", y: 2020, inv: [60, 120], fee: 10, roy: "6%", pay: 26, loc: 9, lp: 6, cl: 0, cs: [10, 12, 11, 8, 8, 9, 8, 7, 4, 4], no: "FSA-2026-008", v: "2027-12" },
  { id: "somsa-house", n: "Somsa House", s: "Umumiy ovqatlanish", c: "Samarqand", y: 2016, inv: [25, 40], fee: 5, roy: "4%", pay: 14, loc: 33, lp: 30, cl: 4, cs: [9, 13, 10, 8, 7, 8, 8, 8, 4, 4], no: "FSA-2026-003", v: "2027-11" },
  { id: "kids-english", n: "Kids English", s: "Ta'lim", c: "Farg'ona", y: 2019, inv: [10, 18], fee: 3, roy: "$200 / oy", pay: 10, loc: 18, lp: 12, cl: 1, cs: [8, 12, 10, 8, 9, 8, 7, 8, 3, 3], no: "FSA-2026-004", v: "2027-11" },
  { id: "toza-servis", n: "Toza Servis", s: "Xizmatlar", c: "Toshkent", y: 2020, inv: [8, 15], fee: 2, roy: "5%", pay: 9, loc: 11, lp: 7, cl: 1, cs: [10, 11, 9, 7, 8, 8, 7, 8, 2, 2], no: "FSA-2026-005", v: "2027-12" },
  { id: "lavash-express", n: "Lavash Express", s: "Umumiy ovqatlanish", c: "Andijon", y: 2021, inv: [18, 28], fee: 4, roy: "5%", pay: 15, loc: 7, lp: 4, cl: 1, cs: [8, 9, 8, 6, 6, 7, 7, 7, 3, 3], no: "FSA-2026-009", v: "2027-06" },
  { id: "non-market", n: "Non Market", s: "Chakana savdo", c: "Namangan", y: 2018, inv: [30, 55], fee: 6, roy: "3%", pay: 22, loc: 12, lp: 11, cl: 3, cs: [9, 10, 8, 6, 6, 6, 7, 6, 3, 2], no: "FSA-2026-007", v: "2027-06" },
  { id: "smart-robotics", n: "Smart Robotics", s: "Ta'lim", c: "Toshkent", y: 2022, inv: [12, 20], fee: 4, roy: "8%", pay: 14, loc: 5, lp: 2, cl: 0, cs: [5, 8, 6, 5, 7, 6, 5, 6, 2, 1], no: "FSA-2026-010", v: "2027-06" },
  { id: "burger-point", n: "Burger Point", s: "Umumiy ovqatlanish", c: "Toshkent", y: 2023, inv: [35, 60], fee: 12, roy: "6%", pay: 30, loc: 3, lp: 1, cl: 1, cs: [4, 6, 3, 4, 4, 4, 4, 3, 2, 1], no: "", v: "" },
];

export const FRANCHISES: Franchise[] = RAW.map((f) => {
  const sc = f.cs.reduce((a, b) => a + b, 0);
  const g = sc >= 85 ? "A" : sc >= 70 ? "B" : sc >= 50 ? "C" : "—";
  return {
    ...f,
    sc,
    g,
    gk: (g === "—" ? "X" : g) as Franchise["gk"],
    gr: Math.round(((f.loc - f.lp) / Math.max(f.lp, 1)) * 100),
    ini: f.n.split(" ").map((w) => w[0]).join("").slice(0, 2),
  };
}).sort((a, b) => b.sc - a.sc);

export const SECTORS = [...new Set(FRANCHISES.map((f) => f.s))];
export const usd = (a: [number, number]) => `$${a[0]}–${a[1]} ming`;
export const levelOf = (f: Franchise) => LEVELS[f.g === "—" ? 3 : "ABC".indexOf(f.g)];
export const getFranchise = (id: string) => FRANCHISES.find((f) => f.id === id);

export const SERVICES = [
  { id: "cert", icon: "cert", t: "Franshiza sertifikatlash", d: "Brendni FSA standartining 10 mezoni bo'yicha baholaymiz va mos kelsa, sertifikat beramiz.", who: "Franshiza sotayotgan yoki sotmoqchi bo'lgan brendlar", res: "FSA sertifikati, ball va daraja, reytingga kiritish", time: "3–4 hafta" },
  { id: "audit", icon: "audit", t: "Franshizani audit qilish", d: "Franshiza paketi, shartnoma va iqtisodiy modelni tekshirib, kamchiliklar ro'yxatini beramiz.", who: "Franshiza paketini tayyorlagan franchayzerlar", res: "Yozma xulosa va tuzatishlar bo'yicha reja", time: "2–3 hafta" },
  { id: "cons", icon: "talk", t: "Franchayzerlar uchun konsultatsiya", d: "Biznesni franshizaga tayyorlash: model, qo'llanmalar, narx siyosati, shartnoma.", who: "Biznesini franshiza qilmoqchi bo'lgan kompaniyalar", res: "Franshizaga tayyorlik rejasi va hujjatlar ro'yxati", time: "1–6 hafta" },
  { id: "inv", icon: "search", t: "Investorlar uchun franshiza tekshiruvi", d: "Sotib olishdan oldin tanlangan franshizani mustaqil tekshiramiz.", who: "Franshiza sotib olmoqchi bo'lgan investorlar", res: "Xavflar ro'yxati va «olish / olmaslik» bo'yicha tavsiya", time: "5–10 ish kuni" },
  { id: "edu", icon: "learn", t: "Ta'lim va seminarlar", d: "Franchayzer va franchayzilar uchun amaliy seminarlar va yopiq dasturlar.", who: "Jamoalar, investorlar, boshlovchi franchayzerlar", res: "Sertifikatli kurs va amaliy materiallar", time: "1 kundan 4 haftagacha" },
];

export const RESEARCH = {
  year: 2026,
  summary:
    "O'zbekiston franshiza bozori tez o'smoqda: ichki brendlar soni xorijiy brendlardan oshib ketdi, lekin ularning faqat bir qismi standart franshiza paketiga ega. Eng faol sohalar — umumiy ovqatlanish, ta'lim va xizmatlar.",
  kpis: [
    ["412", "faol franshiza brendi", 1], ["58%", "ichki (mahalliy) brendlar", 0], ["137", "franshizaga tayyor brendlar", 0], ["64%", "2+ filialli brendlar", 0],
    ["3 200+", "franshiza nuqtalari", 0], ["31%", "Toshkentdan tashqaridagi nuqtalar", 0], ["18 oy", "o'rtacha qoplanish muddati", 0], ["+24%", "brendlar soni, yillik o'sish", 1],
  ] as [string, string, number][],
  sectors: [["Umumiy ovqatlanish", 38], ["Ta'lim", 17], ["Xizmatlar", 14], ["Chakana savdo", 12], ["Go'zallik va sog'liq", 10], ["Boshqa", 9]] as [string, number][],
  branches: [["1 nuqta", 36], ["2–5 nuqta", 34], ["6–20 nuqta", 21], ["20+ nuqta", 9]] as [string, number][],
  years: [["2021", 182], ["2022", 226], ["2023", 271], ["2024", 318], ["2025", 332], ["2026", 412]] as [string, number][],
};

export type NewsItem = { s: string; c: "news" | "articles" | "events"; d: string; t: string; x: string; h: number };
export const NEWS: NewsItem[] = [
  { s: "standart-v1", c: "news", d: "2026-11-28", t: "FSA franshiza standartining birinchi versiyasini e'lon qildi", x: "10 ta mezon va 100 ballik baholash tizimi jamoatchilik muhokamasiga chiqarildi.", h: 12 },
  { s: "tadqiqot-2026", c: "articles", d: "2026-11-14", t: "O'zbekiston franshiza bozori 2026: asosiy xulosalar", x: "Tadqiqotdan 8 ta raqam: ichki brendlar ulushi, sohalar va hududlar bo'yicha taqsimot.", h: 25 },
  { s: "forum-dekabr", c: "events", d: "2026-12-19", t: "Toshkentda franchayzerlar uchun ochiq uchrashuv", x: "Standart mezonlari bo'yicha savol-javob va sertifikatlash jarayoni taqdimoti.", h: 200 },
  { s: "investor-xato", c: "articles", d: "2026-10-30", t: "Franshiza sotib olishda investorlarning 5 ta xatosi", x: "Shartnoma, qoplanish muddati va qo'llab-quvvatlashni qanday tekshirish kerak.", h: 340 },
  { s: "ifa", c: "news", d: "2026-10-12", t: "Xalqaro tajriba: IFA standartlaridan nimani o'rganamiz", x: "Xalqaro franshiza assotsiatsiyasi amaliyoti va mahalliy bozorga moslashtirish.", h: 18 },
  { s: "seminar-paket", c: "events", d: "2026-09-25", t: "Seminar: franshiza paketini qanday yig'ish kerak", x: "Operatsion qo'llanma, brendbuk va o'quv dasturi — amaliy seminar yozuvi.", h: 300 },
  { s: "shartnoma", c: "articles", d: "2026-09-10", t: "Adolatli franshiza shartnomasi: 7 ta muhim band", x: "Hudud, royalti, eksklyuzivlik va chiqish shartlari — nimaga e'tibor berish kerak.", h: 8 },
  { s: "azolik", c: "news", d: "2026-08-29", t: "FSA a'zoligiga qabul boshlandi", x: "Franchayzer, investor va hamkorlar uchun a'zolik turlari va qabul bosqichlari.", h: 30 },
];

export const QUIZ: [string, [string, number][]][] = [
  ["Brendning tovar belgisi ro'yxatdan o'tganmi?", [["Ha, guvohnoma bor", 10], ["Ariza topshirilgan", 5], ["Yo'q / bilmayman", 0]]],
  ["Franchayzerda nechta ishlayotgan nuqta bor?", [["5 va undan ko'p", 10], ["2–4 ta", 7], ["Faqat 1 ta", 2]]],
  ["Birinchi nuqta qancha vaqtdan beri ishlaydi?", [["3 yildan ortiq", 10], ["1–3 yil", 7], ["1 yildan kam", 2]]],
  ["Sizga bir nuqtaning daromad-xarajat (P&L) namunasi berildimi?", [["Ha, raqamlar bilan", 10], ["Faqat og'zaki", 3], ["Yo'q", 0]]],
  ["Qoplanish muddati qanday asoslangan?", [["Ishlayotgan nuqtalar ma'lumoti bilan", 10], ["Taxminiy hisob", 4], ["Asoslanmagan", 0]]],
  ["Operatsion qo'llanma (standartlar kitobi) bormi?", [["Ha, ko'rsatishdi", 10], ["Bor deyishdi, ko'rmadim", 4], ["Yo'q", 0]]],
  ["Ochilishdan oldin o'qitish qanday?", [["Yozma dastur va amaliyot", 10], ["Faqat og'zaki tushuntirish", 4], ["Ko'zda tutilmagan", 0]]],
  ["Shartnomada hudud va eksklyuzivlik yozilganmi?", [["Ha, aniq", 10], ["Qisman", 5], ["Yo'q", 0]]],
  ["Shartnomadan chiqish shartlari aniqmi?", [["Ha", 10], ["Noaniq", 4], ["Yozilmagan", 0]]],
  ["Mavjud franchayzilar bilan gaplasha oldingizmi?", [["Ha, 2 tadan ko'p", 10], ["Bitta bilan", 5], ["Imkon berilmadi", 0]]],
];

export const CONTACT = {
  phone: "+998 71 555-00-00",
  phoneHref: "tel:+998715550000",
  email: "info@fsa.uz",
  telegram: "@fsa_uz",
  telegramHref: "https://t.me/fsa_uz",
  hours: "Du–Ju, 9:00–18:00",
  social: [
    ["Telegram", "TG", "https://t.me/fsa_uz"],
    ["Instagram", "IG", "https://instagram.com/"],
    ["YouTube", "YT", "https://youtube.com/"],
    ["LinkedIn", "in", "https://linkedin.com/"],
    ["Facebook", "FB", "https://facebook.com/"],
  ] as [string, string, string][],
};
