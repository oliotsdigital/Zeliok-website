/* eslint-disable @typescript-eslint/no-unused-vars */
/**
 * ZELIOK Website -> Google Sheets Enquiry Receiver (Google Apps Script)
 *
 * Setup:
 * 1. Open your target Google Sheet -> Extensions -> Apps Script
 * 2. Paste this entire file into Code.gs and save
 * 3. Click Deploy -> New deployment -> Web app
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web app URL (/exec) into .env as:
 *    NEXT_PUBLIC_GOOGLE_SHEETS_WEBHOOK_URL=https://script.google.com/macros/s/.../exec
 */

const SHEET_NAME = "Enquiries";
const HEADERS = [
  "Timestamp",
  "Source",
  "Name",
  "Email",
  "Company",
  "Topic / Scope",
  "Timeline",
  "Budget",
  "Needs NDA",
  "Message / Notes",
  "Page URL",
];

function sanitizeCell(value) {
  const str = value == null ? "" : String(value);
  return /^[=+\-@\t\r]/.test(str) ? "'" + str : str;
}

function getOrCreateSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) || "{}";
    const data = JSON.parse(raw);
    const sheet = getOrCreateSheet();

    sheet.appendRow([
      sanitizeCell(data.timestamp || new Date().toISOString()),
      sanitizeCell(data.source || "Website"),
      sanitizeCell(data.name || ""),
      sanitizeCell(data.email || ""),
      sanitizeCell(data.company || ""),
      sanitizeCell(data.topic || ""),
      sanitizeCell(data.timeline || ""),
      sanitizeCell(data.budget || ""),
      sanitizeCell(data.needsNDA || "No"),
      sanitizeCell(data.message || ""),
      sanitizeCell(data.pageUrl || ""),
    ]);

    return ContentService.createTextOutput(
      JSON.stringify({ status: "success" })
    ).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(
      JSON.stringify({ status: "error", message: String(err) })
    ).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet() {
  return ContentService.createTextOutput(
    JSON.stringify({ status: "ok", service: "ZELIOK Enquiries Receiver" })
  ).setMimeType(ContentService.MimeType.JSON);
}
