const API_BASE = (location.protocol + '//' + location.hostname + ':5000');

const $ = sel => document.querySelector(sel);
const $$ = sel => document.querySelectorAll(sel);

async function fetchStudents() {
  const res = await fetch(API_BASE + '/students');
  return res.json();
}

function renderStudents(list) {
  const tbody = $('#studentsTable tbody');
  tbody.innerHTML = '';
  list.forEach(s => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${escapeHtml(s.name)}</td>
      <td>${escapeHtml(s.email)}</td>
      <td>${escapeHtml(s.course)}</td>
      <td>${s.percentage ?? ''}</td>
      <td>
        <button data-id="${s._id}" class="btn btn-sm btn-danger deleteBtn">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });
  $('#count').textContent = list.length;
}

function escapeHtml(text) {
  if (!text) return '';
  return text.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

async function loadAndRender() {
  try {
    const data = await fetchStudents();
    const list = data.students || [];
    renderStudents(list);
  } catch (err) {
    console.error(err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadAndRender();

  $('#refreshBtn').addEventListener('click', loadAndRender);
  $('#clearBtn').addEventListener('click', () => {
    $('#studentForm').reset();
    $('#formMsg').innerHTML = '';
  });

  $('#studentForm').addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const formData = Object.fromEntries(new FormData(form).entries());
    if (formData.percentage) formData.percentage = Number(formData.percentage);

    try {
      const res = await fetch(API_BASE + '/students', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || JSON.stringify(json));
      $('#formMsg').innerHTML = `<div class="alert alert-success">${json.message}</div>`;
      form.reset();
      loadAndRender();
    } catch (err) {
      $('#formMsg').innerHTML = `<div class="alert alert-danger">${err.message}</div>`;
    }
  });

  $('#studentsTable').addEventListener('click', async e => {
    if (e.target.classList.contains('deleteBtn')) {
      const id = e.target.dataset.id;
      if (!confirm('Delete this student?')) return;
      try {
        const res = await fetch(API_BASE + '/students/' + id, { method: 'DELETE' });
        const json = await res.json();
        if (!res.ok) throw new Error(json.error || JSON.stringify(json));
        loadAndRender();
      } catch (err) {
        alert('Error: ' + err.message);
      }
    }
  });
});

// small helper
function showToast(msg, isError = false) {
  const el = document.createElement('div');
  el.className = 'toast align-items-center text-bg-' + (isError ? 'danger' : 'success') + ' border-0 position-fixed bottom-0 end-0 m-3';
  el.role = 'alert';
  el.innerHTML = `<div class="d-flex"><div class="toast-body">${msg}</div><button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button></div>`;
  document.body.appendChild(el);
  const bs = new bootstrap.Toast(el, { delay: 2000 });
  bs.show();
  el.addEventListener('hidden.bs.toast', () => el.remove());
}
