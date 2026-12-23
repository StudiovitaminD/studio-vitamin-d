// Install in Extensions > Apps Script in the destination Google Sheet.
// Set script properties SHEET_ID, CONTACT_WEBHOOK_SECRET and optionally CONTACT_SHEET_NAME.
function doPost(e) {
  let lock
  try {
    const properties = PropertiesService.getScriptProperties()
    const expected = properties.getProperty('CONTACT_WEBHOOK_SECRET')
    const sheetId = properties.getProperty('SHEET_ID')
    const data = JSON.parse(e.postData.contents)

    if (!expected || !sheetId || data.secret !== expected) return response_(false)
    const fields = [
      ['name', true, 100],
      ['email', true, 254],
      ['company', false, 120],
      ['phone', false, 40],
      ['message', true, 2000],
    ]
    const values = fields.map(([key, required, max]) => {
      const value = data[key]
      if (typeof value !== 'string') throw new Error('Invalid field')
      const clean = value.trim()
      if ((required && !clean) || clean.length > max) throw new Error('Invalid field')
      return clean
    })
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values[1])) return response_(false)

    lock = LockService.getScriptLock()
    lock.waitLock(5000)
    const book = SpreadsheetApp.openById(sheetId)
    const tab = properties.getProperty('CONTACT_SHEET_NAME') || 'Contact Enquiries'
    let sheet = book.getSheetByName(tab)
    if (!sheet) sheet = book.insertSheet(tab)
    const headers = ['Timestamp', 'Name', 'Email', 'Company', 'Phone', 'Message']
    if (!sheet.getLastRow()) sheet.appendRow(headers)
    const existing = sheet.getRange(1, 1, 1, headers.length).getDisplayValues()[0]
    if (existing.some((value, index) => value !== headers[index])) {
      return response_(false) // Never append into an incompatible existing tab.
    }
    // Treat user-submitted values as literal text, never spreadsheet formulas.
    const safe = values.map(value => "'" + value)
    sheet.appendRow([new Date(), ...safe])
    SpreadsheetApp.flush()
    return response_(true)
  } catch (_) {
    return response_(false)
  } finally {
    if (lock && lock.hasLock()) lock.releaseLock()
  }
}

function response_(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok }))
    .setMimeType(ContentService.MimeType.JSON)
}
