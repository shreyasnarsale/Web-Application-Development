/**
 * script.js – Student CGPA Calculator
 * Handles dynamic semester/subject management and API calls.
 */

/* ── State ── */
let semesterCount = 0;

const GRADES = ["O", "A+", "A", "B+", "B", "C", "D", "F"];

/* ══════════════════════════════════════════
   SEMESTER MANAGEMENT
══════════════════════════════════════════ */

/** Add a new semester block with one default subject row */
function addSemester() {
  semesterCount++;
  const idx = semesterCount;
  const container = document.getElementById("semestersContainer");

  const block = document.createElement("div");
  block.className = "semester-block";
  block.id = `sem-${idx}`;
  block.innerHTML = `
    <div class="semester-header">
      <div class="semester-title">
        <span class="sem-num-badge">Sem ${idx}</span>
        Semester ${idx}
      </div>
      <button class="btn-remove-sem" onclick="removeSemester(${idx})"
              title="Remove this semester">
        <i class="bi bi-trash3"></i> Remove
      </button>
    </div>
    <div class="table-responsive">
      <table class="subject-table" id="subjectTable-${idx}">
        <thead>
          <tr>
            <th style="width:35%">Subject Name</th>
            <th style="width:22%">Grade</th>
            <th style="width:22%">Credits</th>
            <th style="width:21%">Action</th>
          </tr>
        </thead>
        <tbody id="subjectBody-${idx}"></tbody>
      </table>
    </div>
    <button class="btn-add-subject mt-2" onclick="addSubject(${idx})">
      <i class="bi bi-plus-circle me-1"></i>Add Subject
    </button>
  `;
  container.appendChild(block);

  // Add two default rows
  addSubject(idx);
  addSubject(idx);
}

/** Remove a semester block */
function removeSemester(idx) {
  const block = document.getElementById(`sem-${idx}`);
  if (block) {
    block.style.animation = "fadeIn .3s ease reverse";
    setTimeout(() => block.remove(), 250);
  }
}

/* ══════════════════════════════════════════
   SUBJECT MANAGEMENT
══════════════════════════════════════════ */

let subjectCounters = {};

/** Add a subject row to a semester */
function addSubject(semIdx) {
  if (!subjectCounters[semIdx]) subjectCounters[semIdx] = 0;
  subjectCounters[semIdx]++;
  const rowId = `row-${semIdx}-${subjectCounters[semIdx]}`;
  const tbody = document.getElementById(`subjectBody-${semIdx}`);

  const gradeOptions = GRADES.map(g => `<option value="${g}">${g}</option>`).join("");

  const tr = document.createElement("tr");
  tr.className = "subject-row";
  tr.id = rowId;
  tr.innerHTML = `
    <td>
      <input type="text" placeholder="e.g. Mathematics" maxlength="60"
             class="subject-name" aria-label="Subject name" />
    </td>
    <td>
      <select class="subject-grade" aria-label="Grade">
        ${gradeOptions}
      </select>
    </td>
    <td>
      <input type="number" min="0.5" max="10" step="0.5" value="4"
             class="subject-credits" aria-label="Credits" />
    </td>
    <td>
      <button class="btn-remove-row" onclick="removeSubject('${rowId}')"
              title="Remove subject" aria-label="Remove subject">
        <i class="bi bi-x-lg"></i>
      </button>
    </td>
  `;
  tbody.appendChild(tr);
}

/** Remove a subject row */
function removeSubject(rowId) {
  const row = document.getElementById(rowId);
  if (row) row.remove();
}

/* ══════════════════════════════════════════
   VALIDATION
══════════════════════════════════════════ */

function validateStudentInfo() {
  const name = document.getElementById("studentName").value.trim();
  const roll = document.getElementById("rollNumber").value.trim();
  let valid = true;

  if (!name) {
    document.getElementById("studentName").classList.add("is-invalid");
    valid = false;
  } else {
    document.getElementById("studentName").classList.remove("is-invalid");
  }

  if (!roll) {
    document.getElementById("rollNumber").classList.add("is-invalid");
    valid = false;
  } else {
    document.getElementById("rollNumber").classList.remove("is-invalid");
  }

  return valid;
}

/** Collect and validate all semester data from the DOM */
function collectSemesters() {
  const semBlocks = document.querySelectorAll(".semester-block");
  if (semBlocks.length === 0) {
    showAlert("Please add at least one semester.", "danger");
    return null;
  }

  const semesters = [];

  for (const block of semBlocks) {
    const rows = block.querySelectorAll(".subject-row");
    if (rows.length === 0) {
      showAlert("Each semester must have at least one subject.", "danger");
      return null;
    }

    const subjects = [];
    for (const row of rows) {
      const name    = row.querySelector(".subject-name").value.trim();
      const grade   = row.querySelector(".subject-grade").value;
      const credits = parseFloat(row.querySelector(".subject-credits").value);

      if (!name) {
        showAlert("All subject names must be filled.", "danger");
        row.querySelector(".subject-name").focus();
        return null;
      }
      if (isNaN(credits) || credits <= 0) {
        showAlert(`Credits for "${name}" must be a positive number.`, "danger");
        return null;
      }

      subjects.push({ name, grade, credits });
    }
    semesters.push(subjects);
  }

  return semesters;
}

/* ══════════════════════════════════════════
   CALCULATE
══════════════════════════════════════════ */

async function handleCalculate() {
  hideAlert();

  if (!validateStudentInfo()) {
    showAlert("Please fill in the student information.", "danger");
    return;
  }

  const semesters = collectSemesters();
  if (!semesters) return;

  const payload = {
    student_name: document.getElementById("studentName").value.trim(),
    roll_number:  document.getElementById("rollNumber").value.trim(),
    semesters,
  };

  // Show loading state
  const btn = document.getElementById("calculateBtn");
  btn.disabled = true;
  btn.innerHTML = `<span class="spinner-border spinner-border-sm me-2"></span>Calculating…`;

  try {
    const response = await fetch("/calculate", {
      method:  "POST",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(payload),
    });

    const data = await response.json();

    if (!data.success) {
      showAlert(data.error || "Calculation failed.", "danger");
    } else {
      renderResults(data);
      document.getElementById("resultsSection").classList.remove("d-none");
      document.getElementById("resultsSection")
              .scrollIntoView({ behavior: "smooth", block: "start" });
      showAlert("CGPA calculated successfully!", "success");
    }

  } catch (err) {
    showAlert("Network error. Please check your connection.", "danger");
  } finally {
    btn.disabled = false;
    btn.innerHTML = `<i class="bi bi-calculator-fill me-2"></i>Calculate CGPA`;
  }
}

/* ══════════════════════════════════════════
   RENDER RESULTS
══════════════════════════════════════════ */

function renderResults(data) {
  // Summary card
  document.getElementById("resStudentName").textContent = data.student_name;
  document.getElementById("resRollNo").textContent      = `Roll No: ${data.roll_number}`;
  document.getElementById("resCGPA").textContent        = data.cgpa.toFixed(2);
  document.getElementById("resSemesters").textContent   = data.semester_results.length;
  document.getElementById("resCredits").textContent     = data.total_credits;
  document.getElementById("resGP").textContent          = data.total_grade_points.toFixed(1);
  document.getElementById("resClassification").innerHTML =
    `<span class="${data.classification.badge}">${data.classification.label}</span>`;

  // Per-semester cards
  const container = document.getElementById("semesterResults");
  container.innerHTML = "";

  data.semester_results.forEach(sem => {
    const subjectRows = sem.subjects.map(s => `
      <tr>
        <td>${escHtml(s.name)}</td>
        <td><strong>${s.grade}</strong></td>
        <td>${s.credits}</td>
        <td>${s.grade_point}</td>
        <td>${s.weighted.toFixed(1)}</td>
      </tr>
    `).join("");

    const col = document.createElement("div");
    col.className = "col-md-6";
    col.innerHTML = `
      <div class="sem-result-card">
        <div class="sem-result-header">
          <span class="sem-label"><i class="bi bi-journal-bookmark-fill me-2 text-primary"></i>Semester ${sem.semester}</span>
          <span class="sgpa-badge">SGPA: ${sem.sgpa.toFixed(2)}</span>
        </div>
        <table class="sem-subject-table">
          <thead>
            <tr>
              <th>Subject</th><th>Grade</th><th>Cr</th><th>GP</th><th>WGP</th>
            </tr>
          </thead>
          <tbody>${subjectRows}</tbody>
        </table>
        <div class="d-flex justify-content-between mt-3 small">
          <span class="text-muted">Credits: <strong class="text-white">${sem.total_credits}</strong></span>
          <span>${sem.classification ? `<span class="${sem.classification.badge}">${sem.classification.label}</span>` : ""}</span>
        </div>
      </div>
    `;
    container.appendChild(col);
  });
}

/* ══════════════════════════════════════════
   RESET
══════════════════════════════════════════ */

function resetAll() {
  document.getElementById("studentName").value = "";
  document.getElementById("rollNumber").value  = "";
  document.getElementById("studentName").classList.remove("is-invalid");
  document.getElementById("rollNumber").classList.remove("is-invalid");
  document.getElementById("semestersContainer").innerHTML = "";
  document.getElementById("resultsSection").classList.add("d-none");
  semesterCount = 0;
  subjectCounters = {};
  hideAlert();

  // Add a default semester
  addSemester();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* ══════════════════════════════════════════
   ALERT HELPERS
══════════════════════════════════════════ */

function showAlert(msg, type = "danger") {
  const banner = document.getElementById("alertBanner");
  const icon   = document.getElementById("alertIcon");
  const msgEl  = document.getElementById("alertMsg");

  banner.classList.remove("d-none", "alert-success", "alert-danger");
  banner.classList.add(`alert-${type}`);
  icon.className = `bi me-2 ${type === "success" ? "bi-check-circle-fill text-success" : "bi-exclamation-circle-fill text-danger"}`;
  msgEl.textContent = msg;

  // Auto-hide after 5s
  clearTimeout(window._alertTimer);
  window._alertTimer = setTimeout(hideAlert, 5000);
}

function hideAlert() {
  document.getElementById("alertBanner").classList.add("d-none");
}

/* ══════════════════════════════════════════
   UTILS
══════════════════════════════════════════ */

function escHtml(str) {
  return str.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

/* ══════════════════════════════════════════
   INIT – add one semester on page load
══════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  addSemester();
});
