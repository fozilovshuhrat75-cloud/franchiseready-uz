/* Google Sheets tab for each lead form on the site (bek, 2026-12-24: every form lands in its own tab).
   Names must match the tabs in the "FSA sayt arizasi qabul qilish" spreadsheet and scripts/sheets-apps-script.js. */
export const SHEETS = {
  home: "Bosh sahifa — ariza",
  homeEval: "Bosh sahifa — baholatish",
  ratingEval: "Reyting — baholatish",
  standardsEval: "Standartlar — baholatish",
  aboutEval: "Biz haqimizda — baholatish",
  /* tab names stay as they are in the sheet and the deployed Apps Script; the site shows other words */
  servicesConsult: "Xizmatlar — maslahat",
  servicesOrder: "Xizmatlar — buyurtma",
  membership: "Aʼzolik",
  contact: "Aloqa",
  quiz: "Franshiza testi",
  expert: "Test — ekspert tekshiruvi",
  calculator: "Kalkulyator",
  other: "Boshqa",
} as const;

export type SheetName = (typeof SHEETS)[keyof typeof SHEETS];
const ALL = new Set<string>(Object.values(SHEETS));
export const sheetOrOther = (s: unknown): SheetName => (typeof s === "string" && ALL.has(s) ? (s as SheetName) : SHEETS.other);
