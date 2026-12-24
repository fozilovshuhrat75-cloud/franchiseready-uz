// FSA.UZ — saytdagi arizalarni shu jadvalga yozadi. Har bir forma oʻz varagʻiga tushadi.
// Jadval: Kengaytmalar → Apps Script → shu kodni qoʻying → Joylashtirish → Veb-ilova (Kim kira oladi: Hamma).
// Veb-ilova havolasi Vercel'dagi SHEETS_WEBHOOK_URL ga qoʻyiladi.
// Varaq nomlari lib/sheets.ts bilan bir xil. Varaq oʻchirib yuborilsa, keyingi arizada qayta ochiladi.
var TABS = [
  "Bosh sahifa — ariza", "Bosh sahifa — baholatish", "Reyting — baholatish", "Standartlar — baholatish",
  "Biz haqimizda — baholatish", "Standartlar — PDF", "Tadqiqot — PDF", "Xizmatlar — maslahat", "Xizmatlar — buyurtma",
  "Aʼzolik", "Aloqa", "Franshiza testi", "Test — ekspert tekshiruvi", "Kalkulyator", "Boshqa"
];
var COLS = [["at", "Sana"], ["form", "Forma"], ["name", "Ism"], ["phone", "Telefon"], ["email", "Email"], ["company", "Kompaniya"],
  ["who", "Kim"], ["sector", "Soha"], ["branches", "Filiallar"], ["comment", "Izoh"], ["mailbox", "Pochta"], ["page", "Sahifa"],
  ["lang", "Til"], ["utm", "UTM"]];

function tabFor(ss, name) {
  if (TABS.indexOf(name) < 0) name = "Boshqa";
  var sh = ss.getSheetByName(name);
  if (!sh) {
    sh = ss.insertSheet(name);
    sh.appendRow(COLS.map(function (c) { return c[1]; }));
    sh.getRange(1, 1, 1, COLS.length).setFontWeight("bold").setBackground("#f2f2f2");
    sh.setFrozenRows(1);
  } else if (sh.getLastRow() === 0) {
    sh.appendRow(COLS.map(function (c) { return c[1]; }));
  }
  return sh;
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    var sh = tabFor(SpreadsheetApp.getActiveSpreadsheet(), String(d.sheet || ""));
    var row = COLS.map(function (c) {
      if (c[0] === "at") return new Date();
      var v = d[c[0]] === undefined || d[c[0]] === null ? "" : String(d[c[0]]);
      return /^[=+\-@]/.test(v) ? "'" + v : v; // telefon (+998…) va formulalar matn boʻlib qolsin
    });
    sh.appendRow(row);
    return ContentService.createTextOutput('{"ok":true}').setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

function doGet() {
  return ContentService.createTextOutput("FSA.UZ arizalar: ishlayapti");
}
