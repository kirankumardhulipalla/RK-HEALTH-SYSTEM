<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RK Health</title>
  <base target="_top">
  <style>
    body { font-family: Arial, sans-serif; margin: 0; padding: 20px; background: #f0f4f8; }
    h1 { color: #1565c0; text-align: center; }
    .card { background: white; padding: 20px; margin: 15px 0; border-radius: 12px; box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
    input, textarea, button { padding: 12px; margin: 8px 0; width: 100%; border-radius: 8px; border: 1px solid #ccc; }
    button { background: #1e88e5; color: white; font-weight: bold; cursor: pointer; }
    button:hover { background: #1565c0; }
    table { width: 100%; border-collapse: collapse; margin-top: 20px; }
    th, td { padding: 12px; border: 1px solid #ddd; }
    th { background: #1e88e5; color: white; }
  </style>
</head>
<body>
  <h1>🏥 RK Health</h1>

  <div class="card">
    <h2>Add New Record</h2>
    <input type="text" id="patientName" placeholder="Patient Name">
    <input type="text" id="doctorName" placeholder="Doctor Name">
    <input type="date" id="appointmentDate">
    <input type="text" id="title" placeholder="Title">
    <textarea id="notes" placeholder="Notes"></textarea>
    <input type="text" id="medicineName" placeholder="Medicine Name">
    <button onclick="addRecord()">Add Record</button>
  </div>

  <div class="card">
    <h2>Records <button onclick="loadRecords()">Refresh</button></h2>
    <table id="recordsTable">
      <thead><tr><th>Patient</th><th>Doctor</th><th>Date</th><th>AI Summary</th></tr></thead>
      <tbody></tbody>
    </table>
  </div>

  <script>
    const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwE5hqrQRBrpbrqJfRS9QI7Lc4WN9xQwNEi30YVFAEA5iPXhrZT2ejVs51MsvgQNFd5Ew/exec";

    async function addRecord() {
      const data = {
        action: "addRecord",
        patientName: document.getElementById("patientName").value,
        doctorName: document.getElementById("doctorName").value,
        appointmentDate: document.getElementById("appointmentDate").value,
        title: document.getElementById("title").value,
        notes: document.getElementById("notes").value,
        medicineName: document.getElementById("medicineName").value
      };

      try {
        const res = await fetch(WEB_APP_URL, {
          method: "POST",
          body: JSON.stringify(data)
        });
        const result = await res.json();
        alert(result.message || "Record Added!");
        loadRecords();
      } catch (e) {
        alert("Error: " + e.message);
      }
    }

    async function loadRecords() {
      try {
        const res = await fetch(WEB_APP_URL);
        const records = await res.json();
        const tbody = document.querySelector("#recordsTable tbody");
        tbody.innerHTML = "";
        records.forEach(r => {
          const row = document.createElement("tr");
          row.innerHTML = `<td>\( {r["Patient Name"] || ''}</td><td> \){r["Doctor Name"] || ''}</td><td>\( {r["Appointment Date"] || ''}</td><td> \){r["AI Visit Summary"] || 'Pending'}</td>`;
          tbody.appendChild(row);
        });
      } catch (e) {
        console.error(e);
      }
    }

    window.onload = loadRecords;
  </script>
</body>
</html>