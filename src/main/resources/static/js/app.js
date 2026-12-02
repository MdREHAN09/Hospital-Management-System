const API = '/api/v1/patients';
let patients = [];
let patientToDelete = null;
let isAddingPatient = false;

const $ = (id) => document.getElementById(id);
function getTodayLocalDate() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function setAddAdmissionDateToday() {
  const today = getTodayLocalDate();
  $('addAdmissionDate').value = today;
  $('addAdmissionDate').max = today;
  $('updateAdmissionDate').max = today;
}
const patientNamePattern = /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u;
function validatePatientName(inputId, feedbackId) {
  const input = $(inputId);
  const feedback = $(feedbackId);
  const value = input.value.trim();
  const valid = value.length > 0 && patientNamePattern.test(value);
  input.setCustomValidity(valid ? '' : 'Patient name must contain letters only; spaces, hyphens and apostrophes are allowed.');
  input.classList.toggle('is-invalid', !valid && value.length > 0);
  if (feedback) feedback.style.display = (!valid && value.length > 0) ? 'block' : 'none';
  return valid;
}
['addPatientName','addPatientNameFeedback','updatePatientName','updatePatientNameFeedback'].forEach((id, index, list) => {
  if (index % 2 === 0) {
    const input = $(id);
    const feedbackId = list[index + 1];
    input.addEventListener('input', () => validatePatientName(id, feedbackId));
    input.addEventListener('blur', () => { if (input.value.trim()) validatePatientName(id, feedbackId); });
  }
});
const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[c]));
function notify(message, type = 'success') {
  const box = $('alertBox');
  box.className = `alert alert-${type}`;
  box.textContent = message;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const body = await response.json();
      message = body.message || body.error || Object.values(body.messages || {}).join(', ') || message;
    } catch (_) {}
    throw new Error(message);
  }
  if (response.status === 204) return null;
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}
function patientCells(p) {
  return `<td>${escapeHtml(p.patientId)}</td><td>${escapeHtml(p.patientName)}</td><td>${escapeHtml(p.age)}</td><td>${escapeHtml(p.gender)}</td><td>${escapeHtml(p.admissionDate)}</td><td>${escapeHtml(p.ailment)}</td><td>${escapeHtml(p.assignedDoctor)}</td>`;
}
function renderPatients() {
  const term = $('searchInput').value.trim().toLowerCase();
  const rows = patients.filter(p => [p.patientName, p.ailment, p.assignedDoctor, String(p.patientId)]
    .some(v => String(v || '').toLowerCase().includes(term)));
  $('patientRows').innerHTML = rows.length ? rows.map(p => `
    <tr>${patientCells(p)}<td class="text-nowrap">
      <button class="btn btn-sm btn-outline-primary edit-btn" data-id="${p.patientId}">Update</button>
      <button class="btn btn-sm btn-outline-danger delete-btn" data-id="${p.patientId}">Delete</button>
    </td></tr>`).join('') : '<tr><td colspan="8" class="empty-state">No patient records found.</td></tr>';
}
async function loadPatients() {
  try {
    patients = await request(API) || [];
    $('totalCount').textContent = patients.length;
    $('maleCount').textContent = patients.filter(p => p.gender.toLowerCase() === 'male').length;
    $('femaleCount').textContent = patients.filter(p => p.gender.toLowerCase() === 'female').length;
    renderPatients();
    const counts = await request(`${API}/reports/doctor-counts`);
    $('doctorCountRows').innerHTML = counts.length
      ? counts.map(x => `<tr><td>${escapeHtml(x.doctorName)}</td><td>${escapeHtml(x.patientCount)}</td></tr>`).join('')
      : '<tr><td colspan="2" class="empty-state">No doctor statistics available.</td></tr>';
  } catch (error) {
    notify(`Unable to load data: ${error.message}. Check the MySQL connection and Spring Boot server.`, 'danger');
  }
}
function showTab(selector) {
  bootstrap.Tab.getOrCreateInstance(document.querySelector(`[data-bs-target="${selector}"]`)).show();
}
function clearUpdateForm() {
  $('updatePatientForm').reset();
  $('updatePatientForm').classList.add('d-none');
  $('updatePatientId').value = '';
}
function fillUpdateForm(p) {
  $('updatePatientId').value = p.patientId;
  $('updatePatientNumberLabel').textContent = p.patientId;
  $('updatePatientName').value = p.patientName;
  $('updateAge').value = p.age;
  $('updateGender').value = p.gender;
  $('updateAdmissionDate').value = p.admissionDate;
  $('updateAilment').value = p.ailment;
  $('updateAssignedDoctor').value = p.assignedDoctor;
  $('updatePatientForm').classList.remove('d-none');
}
async function findPatientForUpdate(event) {
  event.preventDefault();
  const id = $('updatePatientId').value;
  try {
    const p = await request(`${API}/${id}`);
    fillUpdateForm(p);
    notify(`Patient number ${id} loaded. Edit the details and select Update Patient.`);
  } catch (error) {
    clearUpdateForm();
    $('updatePatientId').value = id;
    notify(error.message, 'danger');
  }
}
async function findPatientForDelete(event) {
  event.preventDefault();
  const id = $('deletePatientId').value;
  try {
    const p = await request(`${API}/${id}`);
    patientToDelete = p.patientId;
    $('deletePreviewDetails').innerHTML = `
      <tr><th>Patient Number</th><td>${escapeHtml(p.patientId)}</td></tr>
      <tr><th>Patient Name</th><td>${escapeHtml(p.patientName)}</td></tr>
      <tr><th>Age / Gender</th><td>${escapeHtml(p.age)} / ${escapeHtml(p.gender)}</td></tr>
      <tr><th>Admission Date</th><td>${escapeHtml(p.admissionDate)}</td></tr>
      <tr><th>Ailment</th><td>${escapeHtml(p.ailment)}</td></tr>
      <tr><th>Assigned Doctor</th><td>${escapeHtml(p.assignedDoctor)}</td></tr>`;
    $('deletePreview').classList.remove('d-none');
  } catch (error) {
    patientToDelete = null;
    $('deletePreview').classList.add('d-none');
    notify(error.message, 'danger');
  }
}
$('addPatientForm').addEventListener('submit', async event => {
  event.preventDefault();
  // Prevent duplicate POST requests from rapid double-clicks or repeated submits.
  if (isAddingPatient) return;
  if (!validatePatientName('addPatientName', 'addPatientNameFeedback')) {
    $('addPatientName').reportValidity();
    notify(patientNameError, 'danger');
    return;
  }
  const age = Number($('addAge').value);
  if (!Number.isInteger(age) || age < 0 || age > 120) {
    notify('Age must be a whole number between 0 and 120.', 'warning'); return;
  }
  if ($('addAdmissionDate').value > getTodayLocalDate()) {
    notify('Admission date must be today or an earlier date.', 'warning'); return;
  }
  const payload = {
    patientName: $('addPatientName').value.trim(),
    age,
    gender: $('addGender').value,
    admissionDate: $('addAdmissionDate').value,
    ailment: $('addAilment').value.trim(),
    assignedDoctor: $('addAssignedDoctor').value.trim()
  };
  const addButton = $('addPatientForm').querySelector('button[type="submit"], button:not([type])');
  isAddingPatient = true;
  if (addButton) { addButton.disabled = true; addButton.textContent = 'Saving...'; }
  try {
    const saved = await request(API, { method: 'POST', body: JSON.stringify(payload) });
    $('addPatientForm').reset();
    setAddAdmissionDateToday();
    notify(`Patient added successfully. Assigned patient number: ${saved.patientId}.`);
    await loadPatients();
    showTab('#listPanel');
  } catch (error) {
    notify(error.message, 'danger');
  } finally {
    isAddingPatient = false;
    if (addButton) { addButton.disabled = false; addButton.textContent = 'Save Patient'; }
  }
});
$('findUpdateForm').addEventListener('submit', findPatientForUpdate);
$('updatePatientForm').addEventListener('submit', async event => {
  event.preventDefault();
  const id = $('updatePatientId').value;
  if (!validatePatientName('updatePatientName', 'updatePatientNameFeedback')) {
    $('updatePatientName').reportValidity();
    notify(patientNameError, 'danger');
    return;
  }
  const age = Number($('updateAge').value);
  if (!Number.isInteger(age) || age < 0 || age > 120) {
    notify('Age must be a whole number between 0 and 120.', 'warning'); return;
  }
  if ($('updateAdmissionDate').value > getTodayLocalDate()) {
    notify('Admission date must be today or an earlier date.', 'warning'); return;
  }
  const payload = {
    patientName: $('updatePatientName').value.trim(),
    age,
    gender: $('updateGender').value,
    admissionDate: $('updateAdmissionDate').value,
    ailment: $('updateAilment').value.trim(),
    assignedDoctor: $('updateAssignedDoctor').value.trim()
  };
  try {
    const updated = await request(`${API}/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
    notify(`Patient number ${updated.patientId} updated successfully.`);
    clearUpdateForm();
    loadPatients();
    showTab('#listPanel');
  } catch (error) { notify(error.message, 'danger'); }
});
$('findDeleteForm').addEventListener('submit', findPatientForDelete);
$('confirmDeleteBtn').addEventListener('click', async () => {
  if (!patientToDelete) return;
  if (!confirm(`Permanently delete patient number ${patientToDelete}?`)) return;
  try {
    await request(`${API}/${patientToDelete}`, { method: 'DELETE' });
    notify(`Patient number ${patientToDelete} deleted successfully.`);
    patientToDelete = null;
    $('deletePreview').classList.add('d-none');
    $('findDeleteForm').reset();
    loadPatients();
  } catch (error) { notify(error.message, 'danger'); }
});
$('patientRows').addEventListener('click', event => {
  const edit = event.target.closest('.edit-btn');
  const del = event.target.closest('.delete-btn');
  if (edit) {
    $('updatePatientId').value = edit.dataset.id;
    showTab('#updatePanel');
    $('findUpdateForm').requestSubmit();
  }
  if (del) {
    $('deletePatientId').value = del.dataset.id;
    showTab('#deletePanel');
    $('findDeleteForm').requestSubmit();
  }
});
$('searchInput').addEventListener('input', renderPatients);
$('refreshBtn').addEventListener('click', loadPatients);
$('quickAdd').addEventListener('click', () => showTab('#addPanel'));
$('cancelUpdateBtn').addEventListener('click', clearUpdateForm);

$('admissionReport').addEventListener('submit', async event => {
  event.preventDefault();
  const start = $('startDate').value, end = $('endDate').value;
  if (start > end) { notify('Start date must be on or before end date.', 'warning'); return; }
  const params = new URLSearchParams({ start, end });
  await runReport(`${API}/reports/admissions?${params.toString()}`);
});
$('ailmentReport').addEventListener('submit', event => {
  event.preventDefault();
  const params = new URLSearchParams({ ailment: $('reportAilment').value.trim() });
  runReport(`${API}/reports/ailment?${params.toString()}`);
});
$('doctorReport').addEventListener('submit', event => {
  event.preventDefault();
  const params = new URLSearchParams({ doctor: $('reportDoctor').value.trim() });
  runReport(`${API}/reports/doctor?${params.toString()}`);
});
async function runReport(url) {
  try {
    const rows = await request(url);
    $('reportCount').textContent = `${rows.length} records`;
    $('reportRows').innerHTML = rows.length
      ? rows.map(p => `<tr>${patientCells(p)}</tr>`).join('')
      : '<tr><td colspan="7" class="empty-state">No matching records found.</td></tr>';
  } catch (error) { notify(error.message, 'danger'); }
}
setAddAdmissionDateToday();
loadPatients();
