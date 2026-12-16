function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var p = e.parameter;
    if (p.type === 'formal') {
      // index.html: paid RSVPs. Tick "Paid?" by hand when the Venmo or PayPal arrives.
      var formal = ss.getSheetByName('Formal RSVPs') || ss.insertSheet('Formal RSVPs');
      if (formal.getLastRow() === 0) formal.appendRow(['Timestamp', 'Name', 'Phone', 'Spots', 'Amount due', 'Paid?', 'Help with']);
      // The leading ' keeps Sheets from treating typed text as a formula.
      formal.appendRow([new Date(), "'" + p.name, "'" + p.phone, Number(p.spots) || 1, Number(p.amount) || '', false, "'" + (p.help || '')]);
      formal.getRange(formal.getLastRow(), 6).insertCheckboxes();
    } else {
      var sheet = ss.getSheetByName('RSVPs') || ss.insertSheet('RSVPs');
      if (sheet.getLastRow() === 0) sheet.appendRow(['Timestamp', 'Name', 'Email', 'Phone', '+1s']);
      sheet.appendRow([new Date(), p.name, p.email, "'" + p.phone, "'" + (p.plusOnes || '0')]);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
