// FSA.UZ — saytdagi arizalarni shu jadvalga yozadi.
// Jadval: Kengaytmalar → Apps Script → shu kodni qoʻying → Joylashtirish → Veb-ilova (Kim kira oladi: Hamma).
// Veb-ilova havolasini Vercel'dagi SHEETS_WEBHOOK_URL ga qoʻyiladi.
var COLS = [["at", "Sana"], ["form", "Forma"], ["name", "Ism"], ["phone", "Telefon"], ["email", "Email"], ["company", "Kompaniya"],
  ["who", "Kim"], ["sector", "Soha"], ["branches", "Filiallar"], ["comment", "Izoh"], ["mailbox", "Pochta"], ["page", "Sahifa"],
  ["lang", "Til"], ["utm", "UTM"]];

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var sh = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (sh.getLastRow() === 0) sh.appendRow(COLS.map(function (c) { return c[1]; }));
    var d = JSON.parse(e.postData.contents || "{}");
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
