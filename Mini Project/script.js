"use strict";

const STORAGE_KEYS = {
  medicines: "meditrack_medicines",
  profile: "meditrack_profile",
  bloodPressure: "meditrack_blood_pressure",
  glucose: "meditrack_glucose"
};

const $ = (selector) => document.querySelector(selector);
const toast = $("#toast");
let toastTimer;

let medicines = loadArray(STORAGE_KEYS.medicines);
let bloodPressureReadings = loadArray(STORAGE_KEYS.bloodPressure);
let glucoseReadings = loadArray(STORAGE_KEYS.glucose);
let profile = loadProfile();

const medicineForm = $("#medicineForm");
const medicineNameInput = $("#medicineName");
const dosageInput = $("#dosage");
const reminderTimeInput = $("#reminderTime");
const formMessage = $("#formMessage");
const medicineSearch = $("#medicineSearch");
const medicineList = $("#medicineList");
const scheduleList = $("#scheduleList");

const profileForm = $("#profileForm");
const profileMessage = $("#profileMessage");

const bpForm = $("#bpForm");
const glucoseForm = $("#glucoseForm");
const indiaSearchForm = $("#indiaSearchForm");
const drugSearchForm = $("#drugSearchForm");

// Show a short success or error notification.
function showToast(message, type = "success") {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  toastTimer = setTimeout(() => {
    toast.className = "toast";
  }, 2800);
}

// Read a saved collection and report malformed storage instead of silently hiding it.
function loadArray(key) {
  try {
    const saved = localStorage.getItem(key);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved data has an unexpected format.");
    return parsed;
  } catch (error) {
    showToast(`Could not load saved data: ${error.message}`, "error");
    return [];
  }
}

function loadProfile() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.profile);
    if (!saved) return null;
    const parsed = JSON.parse(saved);
    return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? parsed : null;
  } catch (error) {
    showToast(`Could not load your profile: ${error.message}`, "error");
    return null;
  }
}

// Save data in LocalStorage and surface storage failures to the user.
function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showToast(`Could not save your changes: ${error.message}`, "error");
    return false;
  }
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function formatTime(time) {
  const [hours, minutes] = time.split(":").map(Number);
  const period = hours >= 12 ? "PM" : "AM";
  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`;
}

function formatDate(dateString, options = { month: "short", day: "numeric", year: "numeric" }) {
  const date = new Date(`${dateString}T00:00:00`);
  return Number.isNaN(date.getTime()) ? dateString : date.toLocaleDateString(undefined, options);
}

function dateTimeStamp(reading) {
  return new Date(`${reading.date}T${reading.time || "00:00"}`).getTime() || 0;
}

function showFormMessage(element, message, type) {
  element.textContent = message;
  element.className = `form-message ${type}`;
}

// Save a medicine using the form values, then refresh the dashboard.
function addMedicine(event) {
  event.preventDefault();
  const name = medicineNameInput.value.trim();
  const dosage = dosageInput.value.trim();
  const time = reminderTimeInput.value;

  if (!name || name.length < 2 || !dosage || !time) {
    showFormMessage(formMessage, "Enter a medicine name, dosage, and reminder time.", "error");
    showToast("Please complete all medicine fields.", "error");
    return;
  }

  medicines.push({ id: createId(), name, dosage, time, taken: false });
  const saved = saveData(STORAGE_KEYS.medicines, medicines);
  renderMedicines();
  renderSchedule();
  updateMedicineStats();
  medicineForm.reset();
  if (saved) {
    showFormMessage(formMessage, "Medicine added successfully.", "success");
    showToast(`${name} was added.`);
  }
}

function updateMedicineStats() {
  const completed = medicines.filter((medicine) => medicine.taken).length;
  $("#totalCount").textContent = medicines.length;
  $("#pendingCount").textContent = medicines.length - completed;
  $("#completedCount").textContent = completed;
}

function makeEmptyState(iconText, message, compact = false) {
  const empty = document.createElement("div");
  empty.className = `empty-state${compact ? " compact" : ""}`;
  const icon = document.createElement("span");
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = iconText;
  const copy = document.createElement("p");
  copy.textContent = message;
  empty.append(icon, copy);
  return empty;
}

function createMedicineCard(medicine) {
  const card = document.createElement("article");
  card.className = `medicine-card${medicine.taken ? " completed" : ""}`;
  const top = document.createElement("div");
  top.className = "medicine-card-top";

  const name = document.createElement("h3");
  name.className = "medicine-name";
  name.textContent = medicine.name;
  const status = document.createElement("span");
  status.className = `status-pill${medicine.taken ? " done" : ""}`;
  status.textContent = medicine.taken ? "Taken" : "Pending";
  top.append(name, status);

  const meta = document.createElement("div");
  meta.className = "medicine-meta";
  const dose = document.createElement("span");
  dose.textContent = `💊 ${medicine.dosage}`;
  const time = document.createElement("span");
  time.textContent = `🕒 ${formatTime(medicine.time)}`;
  meta.append(dose, time);

  const actions = document.createElement("div");
  actions.className = "medicine-actions";
  const toggleButton = document.createElement("button");
  toggleButton.type = "button";
  toggleButton.className = "small-button";
  toggleButton.textContent = medicine.taken ? "Undo Taken" : "Mark as Taken";
  toggleButton.addEventListener("click", () => toggleMedicine(medicine.id));

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "small-button delete-button";
  deleteButton.textContent = "Delete";
  deleteButton.addEventListener("click", () => deleteMedicine(medicine.id));
  actions.append(toggleButton, deleteButton);
  card.append(top, meta, actions);
  return card;
}

function renderMedicines() {
  medicineList.replaceChildren();
  const search = medicineSearch.value.trim().toLowerCase();
  const filtered = medicines.filter((medicine) =>
    medicine.name.toLowerCase().includes(search) ||
    medicine.dosage.toLowerCase().includes(search)
  );

  if (filtered.length === 0) {
    medicineList.append(makeEmptyState(
      medicines.length === 0 ? "💊" : "⌕",
      medicines.length === 0 ? "No medicines saved yet. Add your first medicine above." : "No medicines match your search."
    ));
    return;
  }
  medicineList.append(...filtered.map(createMedicineCard));
}

function toggleMedicine(id) {
  const medicine = medicines.find((item) => item.id === id);
  if (!medicine) return;
  medicine.taken = !medicine.taken;
  const saved = saveData(STORAGE_KEYS.medicines, medicines);
  renderMedicines();
  renderSchedule();
  updateMedicineStats();
  if (saved) showToast(medicine.taken ? `${medicine.name} marked as taken.` : `${medicine.name} returned to pending.`);
}

function deleteMedicine(id) {
  const medicine = medicines.find((item) => item.id === id);
  if (!medicine) return;
  medicines = medicines.filter((item) => item.id !== id);
  const saved = saveData(STORAGE_KEYS.medicines, medicines);
  renderMedicines();
  renderSchedule();
  updateMedicineStats();
  if (saved) showToast(`${medicine.name} was deleted.`);
}

function renderSchedule() {
  scheduleList.replaceChildren();
  const pending = medicines
    .filter((medicine) => !medicine.taken)
    .sort((first, second) => first.time.localeCompare(second.time));

  if (pending.length === 0) {
    scheduleList.append(makeEmptyState(
      "✅",
      medicines.length === 0 ? "Your schedule is empty. Add a medicine to get started." : "All medicines are completed. Great work!"
    ));
    return;
  }

  pending.forEach((medicine) => {
    const item = document.createElement("div");
    item.className = "schedule-item";
    const time = document.createElement("div");
    time.className = "schedule-time";
    time.textContent = formatTime(medicine.time);
    const info = document.createElement("div");
    info.className = "schedule-info";
    const name = document.createElement("strong");
    name.textContent = medicine.name;
    const dosage = document.createElement("span");
    dosage.textContent = medicine.dosage;
    info.append(name, dosage);
    item.append(time, info);
    scheduleList.append(item);
  });
}

// Keep the profile edit form and dashboard summary in sync.
function renderProfile() {
  const display = $("#profileDisplay");
  display.replaceChildren();
  if (!profile) {
    display.append(makeEmptyState("👤", "Add your details to personalize your health dashboard.", true));
    $("#welcomeHeading").textContent = "Welcome to MediTrack";
    $("#profileFormTitle").textContent = "Set up your profile";
    $("#profileForm button").textContent = "Save profile";
    return;
  }

  $("#welcomeHeading").textContent = `Welcome, ${profile.name}`;
  $("#profileFormTitle").textContent = "Edit your profile";
  $("#profileForm button").textContent = "Update profile";
  const items = [
    ["Name", profile.name],
    ["Gender", profile.gender],
    ["Age", `${profile.age} years`],
    ["Weight", `${profile.weight} kg`],
    ["Height", `${profile.height} cm`]
  ];
  items.forEach(([label, value]) => {
    const item = document.createElement("div");
    item.className = "profile-item";
    const caption = document.createElement("span");
    caption.textContent = label;
    const detail = document.createElement("strong");
    detail.textContent = value;
    item.append(caption, detail);
    display.append(item);
  });
}

function saveProfile(event) {
  event.preventDefault();
  const name = $("#profileName").value.trim();
  const gender = $("#profileGender").value;
  const age = Number($("#profileAge").value);
  const weight = Number($("#profileWeight").value);
  const height = Number($("#profileHeight").value);

  if (!name || !gender || !Number.isInteger(age) || age < 1 || age > 120 ||
      !Number.isFinite(weight) || weight < 1 || weight > 500 ||
      !Number.isFinite(height) || height < 30 || height > 260) {
    showFormMessage(profileMessage, "Enter a name and valid age, weight, height, and gender.", "error");
    showToast("Please check the profile details.", "error");
    return;
  }

  profile = { name, gender, age, weight, height };
  const saved = saveData(STORAGE_KEYS.profile, profile);
  renderProfile();
  if (saved) {
    showFormMessage(profileMessage, "Profile saved successfully.", "success");
    showToast("Your profile was saved.");
  }
}

function populateProfileForm() {
  if (!profile) return;
  $("#profileName").value = profile.name || "";
  $("#profileGender").value = profile.gender || "";
  $("#profileAge").value = profile.age || "";
  $("#profileWeight").value = profile.weight || "";
  $("#profileHeight").value = profile.height || "";
}

function readingDateTimeIsValid(date, time) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    return false;
  }
  const parsedDate = new Date(`${date}T00:00:00`);
  const [year, month, day] = date.split("-").map(Number);
  return parsedDate.getFullYear() === year &&
    parsedDate.getMonth() + 1 === month &&
    parsedDate.getDate() === day;
}

// Apply adult reference categories only; this is not a diagnosis.
function getBpCategory(systolic, diastolic) {
  if (systolic > 180 || diastolic > 120) return "Crisis range";
  if (systolic >= 140 || diastolic >= 90) return "Stage 2 range";
  if (systolic >= 130 || diastolic >= 80) return "Stage 1 range";
  if (systolic >= 120 && systolic <= 129 && diastolic < 80) return "Elevated range";
  return "Normal range";
}

function addBloodPressureReading(event) {
  event.preventDefault();
  const systolic = Number($("#bpSystolic").value);
  const diastolic = Number($("#bpDiastolic").value);
  const date = $("#bpDate").value;
  const time = $("#bpTime").value;
  const notes = $("#bpNotes").value.trim();

  if (!Number.isInteger(systolic) || systolic < 50 || systolic > 300 ||
      !Number.isInteger(diastolic) || diastolic < 30 || diastolic > 200 ||
      systolic <= diastolic || !readingDateTimeIsValid(date, time)) {
    showFormMessage($("#bpMessage"), "Enter valid values and ensure systolic is higher than diastolic.", "error");
    showToast("Please check the blood pressure reading.", "error");
    return;
  }

  bloodPressureReadings.push({ id: createId(), systolic, diastolic, date, time, notes });
  const saved = saveData(STORAGE_KEYS.bloodPressure, bloodPressureReadings);
  bpForm.reset();
  setDefaultMeasurementDateTime();
  if (saved) {
    showFormMessage($("#bpMessage"), "Blood pressure reading saved.", "success");
    showToast("Blood pressure reading saved.");
  }
  renderBloodPressure();
}

function addGlucoseReading(event) {
  event.preventDefault();
  const value = Number($("#glucoseValue").value);
  const type = $("#glucoseType").value;
  const date = $("#glucoseDate").value;
  const time = $("#glucoseTime").value;
  const notes = $("#glucoseNotes").value.trim();

  if (!Number.isFinite(value) || value <= 0 || value > 2000 ||
      !type || !readingDateTimeIsValid(date, time)) {
    showFormMessage($("#glucoseMessage"), "Enter a valid glucose value, reading type, date, and time.", "error");
    showToast("Please check the glucose reading.", "error");
    return;
  }

  glucoseReadings.push({ id: createId(), value, type, date, time, notes });
  const saved = saveData(STORAGE_KEYS.glucose, glucoseReadings);
  glucoseForm.reset();
  setDefaultMeasurementDateTime();
  if (saved) {
    showFormMessage($("#glucoseMessage"), "Glucose reading saved.", "success");
    showToast("Glucose reading saved.");
  }
  renderGlucose();
}

function setDefaultMeasurementDateTime() {
  const now = new Date();
  const date = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");
  const time = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  ["bpDate", "glucoseDate"].forEach((id) => { $(`#${id}`).value = date; });
  ["bpTime", "glucoseTime"].forEach((id) => { $(`#${id}`).value = time; });
}

function getFilteredReadings(readings, filter) {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (filter === "week") start.setDate(start.getDate() - 6);
  if (filter === "month") start.setDate(start.getDate() - 29);
  const filtered = filter === "all" ? [...readings] : readings.filter((reading) => {
    const date = new Date(`${reading.date}T00:00:00`);
    return !Number.isNaN(date.getTime()) && date >= start && date <= now;
  });
  return filtered.sort((first, second) => dateTimeStamp(second) - dateTimeStamp(first));
}

function deleteReading(type, id) {
  let saved;
  if (type === "bp") {
    bloodPressureReadings = bloodPressureReadings.filter((reading) => reading.id !== id);
    saved = saveData(STORAGE_KEYS.bloodPressure, bloodPressureReadings);
    renderBloodPressure();
  } else {
    glucoseReadings = glucoseReadings.filter((reading) => reading.id !== id);
    saved = saveData(STORAGE_KEYS.glucose, glucoseReadings);
    renderGlucose();
  }
  if (saved) showToast("Reading deleted.");
}

function createTable(headers, rows, emptyMessage) {
  if (rows.length === 0) return makeEmptyState("📈", emptyMessage, true);
  const table = document.createElement("table");
  table.className = "data-table";
  const head = document.createElement("thead");
  const headerRow = document.createElement("tr");
  headers.forEach((text) => {
    const cell = document.createElement("th");
    cell.scope = "col";
    cell.textContent = text;
    headerRow.append(cell);
  });
  head.append(headerRow);
  const body = document.createElement("tbody");
  rows.forEach((row) => body.append(row));
  table.append(head, body);
  return table;
}

function makeTableRow(cells, onDelete) {
  const row = document.createElement("tr");
  cells.forEach((value, index) => {
    const cell = document.createElement("td");
    if (index === cells.length - 1 && value) cell.className = "reading-notes";
    cell.textContent = value || "—";
    row.append(cell);
  });
  const actionCell = document.createElement("td");
  const button = document.createElement("button");
  button.type = "button";
  button.className = "table-delete";
  button.textContent = "Delete";
  button.setAttribute("aria-label", "Delete reading");
  button.addEventListener("click", onDelete);
  actionCell.append(button);
  row.append(actionCell);
  return row;
}

function renderBloodPressure() {
  const filter = $("#bpFilter").value;
  const readings = getFilteredReadings(bloodPressureReadings, filter);
  const allSorted = [...bloodPressureReadings].sort((a, b) => dateTimeStamp(b) - dateTimeStamp(a));
  $("#bpResultCount").textContent = `${readings.length} reading${readings.length === 1 ? "" : "s"}`;

  const latest = $("#latestBp");
  latest.replaceChildren();
  if (allSorted.length === 0) {
    latest.append(makeEmptyState("💗", "Your saved BP reading will appear here.", true));
  } else {
    const reading = allSorted[0];
    const value = document.createElement("strong");
    value.className = "latest-value";
    value.textContent = `${reading.systolic}/${reading.diastolic}`;
    const unit = document.createElement("span");
    unit.className = "latest-unit";
    unit.textContent = "mmHg";
    const category = document.createElement("span");
    const categoryText = getBpCategory(reading.systolic, reading.diastolic);
    category.className = `bp-category${categoryText === "Normal range" ? "" : " caution"}`;
    category.textContent = categoryText;
    const meta = document.createElement("span");
    meta.className = "latest-meta";
    meta.textContent = `${formatDate(reading.date)} · ${formatTime(reading.time)}`;
    latest.append(value, unit, category, meta);
  }

  const rows = readings.map((reading) => makeTableRow([
    formatDate(reading.date),
    formatTime(reading.time),
    `${reading.systolic} / ${reading.diastolic}`,
    getBpCategory(reading.systolic, reading.diastolic),
    reading.notes
  ], () => deleteReading("bp", reading.id)));
  const history = $("#bpHistory");
  history.replaceChildren(createTable(
    ["Date", "Time", "Systolic / Diastolic", "Reference range", "Notes", "Action"],
    rows,
    "No readings for this time range. Add a reading to start your history."
  ));
  drawLineChart($("#bpChart"), readings, [
    { key: "systolic", color: "#168d80" },
    { key: "diastolic", color: "#528bd4" }
  ], "mmHg");
}

function renderGlucose() {
  const filter = $("#glucoseFilter").value;
  const readings = getFilteredReadings(glucoseReadings, filter);
  const allSorted = [...glucoseReadings].sort((a, b) => dateTimeStamp(b) - dateTimeStamp(a));
  $("#glucoseResultCount").textContent = `${readings.length} reading${readings.length === 1 ? "" : "s"}`;

  const latest = $("#latestGlucose");
  latest.replaceChildren();
  if (allSorted.length === 0) {
    latest.append(makeEmptyState("🩸", "Your saved glucose reading will appear here.", true));
  } else {
    const reading = allSorted[0];
    const value = document.createElement("strong");
    value.className = "latest-value";
    value.textContent = `${reading.value} mg/dL`;
    const type = document.createElement("span");
    type.className = "latest-unit";
    type.textContent = reading.type;
    const meta = document.createElement("span");
    meta.className = "latest-meta";
    meta.textContent = `${formatDate(reading.date)} · ${formatTime(reading.time)}`;
    latest.append(value, type, meta);
  }

  const rows = readings.map((reading) => makeTableRow([
    formatDate(reading.date),
    formatTime(reading.time),
    `${reading.value} mg/dL`,
    reading.type,
    reading.notes
  ], () => deleteReading("glucose", reading.id)));
  const history = $("#glucoseHistory");
  history.replaceChildren(createTable(
    ["Date", "Time", "Glucose", "Reading type", "Notes", "Action"],
    rows,
    "No readings for this time range. Add a reading to start your history."
  ));
  drawLineChart($("#glucoseChart"), readings, [
    { key: "value", color: "#8a67c7" }
  ], "mg/dL");
}

// Draw a responsive date-wise chart with one independently plotted line per series.
function drawLineChart(canvas, readingsDescending, series, unit) {
  const rect = canvas.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  const context = canvas.getContext("2d");
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const width = rect.width;
  const height = rect.height;
  const pad = { top: 16, right: 18, bottom: 36, left: 48 };
  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;
  context.clearRect(0, 0, width, height);

  const readings = [...readingsDescending].sort((a, b) => dateTimeStamp(a) - dateTimeStamp(b));
  if (readings.length === 0) {
    context.fillStyle = "#71827f";
    context.font = "14px Segoe UI, Arial, sans-serif";
    context.textAlign = "center";
    context.fillText("Add readings to see your trend chart", width / 2, height / 2);
    return;
  }

  const values = readings.flatMap((reading) => series.map((item) => Number(reading[item.key])));
  let minimum = Math.min(...values);
  let maximum = Math.max(...values);
  if (minimum === maximum) {
    minimum -= unit === "mmHg" ? 10 : 10;
    maximum += unit === "mmHg" ? 10 : 10;
  }
  const range = maximum - minimum;
  minimum = Math.max(0, minimum - range * 0.12);
  maximum += range * 0.12;

  context.font = "11px Segoe UI, Arial, sans-serif";
  context.textAlign = "right";
  context.textBaseline = "middle";
  for (let tick = 0; tick <= 4; tick += 1) {
    const value = maximum - ((maximum - minimum) * tick) / 4;
    const y = pad.top + (plotHeight * tick) / 4;
    context.strokeStyle = "#e8efed";
    context.lineWidth = 1;
    context.beginPath();
    context.moveTo(pad.left, y);
    context.lineTo(width - pad.right, y);
    context.stroke();
    context.fillStyle = "#768783";
    context.fillText(String(Math.round(value)), pad.left - 8, y);
  }

  context.fillStyle = "#768783";
  context.textAlign = "center";
  context.textBaseline = "top";
  const labelIndexes = readings.length === 1
    ? [0]
    : [...new Set([0, Math.floor((readings.length - 1) / 2), readings.length - 1])];
  labelIndexes.forEach((index) => {
    const x = pointX(index, readings.length, pad.left, plotWidth);
    context.fillText(formatDate(readings[index].date, { month: "short", day: "numeric" }), x, height - pad.bottom + 12);
  });

  series.forEach((item) => {
    context.beginPath();
    context.strokeStyle = item.color;
    context.lineWidth = 2.5;
    context.lineJoin = "round";
    context.lineCap = "round";
    readings.forEach((reading, index) => {
      const x = pointX(index, readings.length, pad.left, plotWidth);
      const value = Number(reading[item.key]);
      const y = pad.top + ((maximum - value) / (maximum - minimum)) * plotHeight;
      if (index === 0) context.moveTo(x, y);
      else context.lineTo(x, y);
    });
    context.stroke();

    readings.forEach((reading, index) => {
      const x = pointX(index, readings.length, pad.left, plotWidth);
      const value = Number(reading[item.key]);
      const y = pad.top + ((maximum - value) / (maximum - minimum)) * plotHeight;
      context.beginPath();
      context.fillStyle = "#ffffff";
      context.arc(x, y, 4, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = item.color;
      context.lineWidth = 2;
      context.stroke();
    });
  });
}

function pointX(index, count, left, plotWidth) {
  return count === 1 ? left + plotWidth / 2 : left + (plotWidth * index) / (count - 1);
}

// Build a verified-source catalog link without presenting products as recommendations.
function searchIndiaCatalog(event) {
  event.preventDefault();
  const query = $("#indiaMedicineSearch").value.trim();
  const status = $("#indiaSearchStatus");
  const results = $("#indiaCatalogResults");
  results.replaceChildren();

  if (query.length < 2) {
    status.textContent = "Enter at least two characters to search the catalog.";
    status.className = "drug-status error";
    return;
  }

  status.textContent = "Use this search term in the official PMBJP catalog to check current listings.";
  status.className = "drug-status";

  const card = document.createElement("article");
  card.className = "catalog-result-card";
  const title = document.createElement("h3");
  title.textContent = `Search for “${query}”`;
  const details = document.createElement("p");
  details.textContent = "The official catalog opens separately. Enter the search term there and verify product details, including the labeled strength and manufacturer if listed.";
  const link = document.createElement("a");
  link.className = "primary-button catalog-link";
  link.href = "https://janaushadhi.gov.in/ProductList.aspx";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = "Open official PMBJP catalog ↗";
  card.append(title, details, link);
  results.append(card);
}

// Fetch public FDA drug label information and present concise label fields.
async function searchDrugInfo(event) {
  event.preventDefault();
  const query = $("#drugSearch").value.trim();
  const status = $("#drugStatus");
  const results = $("#drugResults");
  if (query.length < 2) {
    status.textContent = "Enter at least two characters to search.";
    status.className = "drug-status error";
    results.replaceChildren();
    return;
  }

  status.textContent = "Loading medicine information...";
  status.className = "drug-status";
  results.replaceChildren();
  try {
    const escaped = query.replace(/["\\]/g, "\\$&");
    const search = `(openfda.brand_name:"${escaped}" OR openfda.generic_name:"${escaped}")`;
    const params = new URLSearchParams({ search, limit: "5" });
    const response = await fetch(`https://api.fda.gov/drug/label.json?${params}`);
    if (response.status === 404) {
      status.textContent = "No medicine information found for that name.";
      return;
    }
    if (!response.ok) throw new Error(`The FDA service returned status ${response.status}.`);
    const data = await response.json();
    const records = Array.isArray(data.results) ? data.results : [];
    if (records.length === 0) {
      status.textContent = "No medicine information found for that name.";
      return;
    }
    status.textContent = `${records.length} result${records.length === 1 ? "" : "s"} found.`;
    records.forEach(renderDrugRecord);
  } catch (error) {
    status.textContent = error instanceof TypeError
      ? "Unable to connect to openFDA. Check your internet connection."
      : error.message;
    status.className = "drug-status error";
  }
}

function renderDrugRecord(record) {
  const card = document.createElement("article");
  card.className = "drug-card";
  const openFda = record.openfda || {};
  const brandNames = openFda.brand_name || openFda.generic_name || ["Name not available"];
  const title = document.createElement("h3");
  title.textContent = Array.isArray(brandNames) ? brandNames.slice(0, 3).join(", ") : brandNames;
  card.append(title);

  [
    ["Purpose", record.purpose],
    ["Usage and dosage", record.indications_and_usage],
    ["Warnings", record.warnings]
  ].forEach(([label, value]) => {
    const detail = document.createElement("div");
    detail.className = "drug-detail";
    const heading = document.createElement("strong");
    heading.textContent = `${label}:`;
    const copy = document.createElement("span");
    copy.textContent = Array.isArray(value)
      ? value.slice(0, 2).join(" ")
      : value || "Information not included in this label.";
    detail.append(heading, copy);
    card.append(detail);
  });
  $("#drugResults").append(card);
}

function renderAll() {
  renderProfile();
  updateMedicineStats();
  renderMedicines();
  renderSchedule();
  renderBloodPressure();
  renderGlucose();
}

medicineForm.addEventListener("submit", addMedicine);
medicineSearch.addEventListener("input", renderMedicines);
profileForm.addEventListener("submit", saveProfile);
bpForm.addEventListener("submit", addBloodPressureReading);
glucoseForm.addEventListener("submit", addGlucoseReading);
$("#bpFilter").addEventListener("change", renderBloodPressure);
$("#glucoseFilter").addEventListener("change", renderGlucose);
indiaSearchForm.addEventListener("submit", searchIndiaCatalog);
drugSearchForm.addEventListener("submit", searchDrugInfo);

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".nav-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    drawLineChart($("#bpChart"), getFilteredReadings(bloodPressureReadings, $("#bpFilter").value), [
      { key: "systolic", color: "#168d80" },
      { key: "diastolic", color: "#528bd4" }
    ], "mmHg");
    drawLineChart($("#glucoseChart"), getFilteredReadings(glucoseReadings, $("#glucoseFilter").value), [
      { key: "value", color: "#8a67c7" }
    ], "mg/dL");
  }, 100);
});

populateProfileForm();
setDefaultMeasurementDateTime();
renderAll();
