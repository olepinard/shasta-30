function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var p = e.parameter;
    if (p.type === 'formal') {
      // rsvp.html: paid RSVPs. "Paid?" is filled in by hand when the Venmo arrives.
      var formal = ss.getSheetByName('Formal RSVPs') || ss.insertSheet('Formal RSVPs');
      if (formal.getLastRow() === 0) formal.appendRow(['Timestamp', 'Name', 'Email', 'Phone', 'Amount due', 'Paid?']);
      formal.appendRow([new Date(), p.name, p.email, "'" + p.phone, Number(p.amount) || '', '']);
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
