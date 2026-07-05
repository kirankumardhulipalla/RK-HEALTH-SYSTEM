const SHEET_ID = "197QtpKXn4lZekQ1oeazyCLpzPWuWliSyZ9K3OENdihY";
const SHEET_NAME = "RK Health - Cloud Data Store";
const GROQ_API_KEY = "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";

// Get all records
function getAllRecords() {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sheet = ss.getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const records = data.slice(1).map(row => {
    let obj = {};
    headers.forEach((header, i) => {
      obj[header] = row[i];
    });
    return obj;
  });
  return records;
}

// Add new record
function addRecord(record) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sheet = ss.getSheetByName(SHEET_NAME);
  
  sheet.appendRow([
    new Date().getTime(),                    // A: ID
    record.patientName || "",                // B: Patient Name
    record.doctorName || "",                 // C: Doctor Name
    record.appointmentDate || "",            // D: Appointment Date
    record.appointmentTime || "10:00 AM",    // E: Time
    record.title || "Consultation",          // F: Title
    record.notes || "",                      // G: Notes
    record.medicineName || "",               // H: Medicine Name
    "",                                      // I: Dosage
    "",                                      // J: Timing
    "",                                      // K: Phone Number
    "",                                      // L: AI Summary
    "Pending"                                // M: Status
  ]);
  
  return { success: true, message: "✅ Record added successfully!" };
}

// Generate AI Summary using Groq
function generateAISummary(recordId, patientData) {
  const url = "https://api.groq.com/openai/v1/chat/completions";
  
  const prompt = `Create a short, patient-friendly summary for:
Patient: ${patientData["Patient Name"] || "Patient"}
Doctor: ${patientData["Doctor Name"] || "Doctor"}
Date: ${patientData["Appointment Date"]}
Title: ${patientData.Title || patientData.title || "Visit"}
Notes: ${patientData.Notes || patientData.notes || ""}

Use simple language.`;

  const payload = {
    model: "llama3-70b-8192",
    messages: [{ role: "user", content: prompt }],
    temperature: 0.5,
    max_tokens: 300
  };

  const options = {
    method: "post",
    headers: {
      "Authorization": "Bearer " + GROQ_API_KEY,
      "Content-Type": "application/json"
    },
    payload: JSON.stringify(payload)
  };

  try {
    const response = UrlFetchApp.fetch(url, options);
    const json = JSON.parse(response.getContentText());
    const summary = json.choices[0].message.content.trim();

    updateAISummary(recordId, summary);
    return { success: true, summary: summary };
  } catch (e) {
    return { success: false, summary: "AI failed: " + e.toString() };
  }
}

// Update AI Summary
function updateAISummary(id, summary) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  const sheet = ss.getSheetByName(SHEET_NAME);
  const data = sheet.getDataRange().getValues();
  
  for (let i = 1; i < data.length; i++) {
    if (data[i][0] == id) {
      sheet.getRange(i + 1, 12).setValue(summary);
      return true;
    }
  }
  return false;
}

// Web App
function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('RK Health')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function doPost(e) {
  try {
    const data = JSON.parse(e.postData.contents);
    
    if (data.action === "addRecord") {
      return ContentService.createTextOutput(JSON.stringify(addRecord(data)));
    }
    if (data.action === "getRecords") {
      return ContentService.createTextOutput(JSON.stringify(getAllRecords()));
    }
    if (data.action === "generateSummary") {
      return ContentService.createTextOutput(JSON.stringify(generateAISummary(data.id, data)));
    }
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ error: error.toString() }));
  }
}