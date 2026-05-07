// script.js - handles form submission, validation, and patient counter

document.addEventListener('DOMContentLoaded', function () {
  // Elements
  const form = document.getElementById('patientForm');
  const patientCountEl = document.getElementById('patientCount');
  const alertPlaceholder = document.getElementById('alertPlaceholder');
  const resetBtn = document.getElementById('resetCount');
  const yearEl = document.getElementById('year');

  // Initialize year in footer
  yearEl.textContent = new Date().getFullYear();

  // Load patients array and count from localStorage
  let patients = JSON.parse(localStorage.getItem('patients') || '[]');
  let patientCount = patients.length;
  patientCountEl.textContent = patientCount;

  const patientsTableBody = document.getElementById('patientsTableBody');
  const clearAllBtn = document.getElementById('clearAllPatients');
  const exportBtn = document.getElementById('exportCsv');
  const patientModalEl = document.getElementById('patientModal');
  const modalName = document.getElementById('modalName');
  const modalAge = document.getElementById('modalAge');
  const modalGender = document.getElementById('modalGender');
  const modalMobile = document.getElementById('modalMobile');
  const modalEmail = document.getElementById('modalEmail');
  const modalAddress = document.getElementById('modalAddress');
  const modalDisease = document.getElementById('modalDisease');
  const modalCreated = document.getElementById('modalCreated');
  const modalDeleteBtn = document.getElementById('modalDelete');
  let currentModalPatientId = null;
  const bsModal = new bootstrap.Modal(patientModalEl);

  // Utility: show bootstrap alert
  function showAlert(message, type = 'success'){
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">
      ${message}
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>`;
    alertPlaceholder.append(wrapper);
    // Auto-dismiss after 4s
    setTimeout(()=>{
      const bsAlert = bootstrap.Alert.getOrCreateInstance(wrapper.querySelector('.alert'));
      bsAlert.close();
    }, 4000);
  }

  // Simple validators
  function isValidEmail(email){
    // Basic email regex - suitable for beginner-level validation
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidMobile(mobile){
    // Accepts 10 digit numbers starting with 6-9 (common pattern) or any 10-digit sequence
    return /^\d{10}$/.test(mobile);
  }

  // Handle form submit
  form.addEventListener('submit', function(e){
    e.preventDefault();
    // Collect values
    const name = document.getElementById('name').value.trim();
    const age = document.getElementById('age').value.trim();
    const mobile = document.getElementById('mobile').value.trim();
    const email = document.getElementById('email').value.trim();
    const gender = document.querySelector('input[name="gender"]:checked');

    // Validation
    const errors = [];
    if(!name) errors.push('Patient name is required.');
    if(!age || isNaN(age) || Number(age) <= 0) errors.push('Enter a valid age.');
    if(!gender) errors.push('Please select a gender.');
    if(!mobile || !isValidMobile(mobile)) errors.push('Enter a valid 10-digit mobile number.');
    if(email && !isValidEmail(email)) errors.push('Enter a valid email address.');

    // If errors, show danger alert
    if(errors.length){
      showAlert(errors.join('<br>'), 'danger');
      return;
    }

    // Create patient object and persist
    const patient = {
      id: 'p' + Date.now(),
      name: name,
      age: age,
      gender: gender.value,
      mobile: mobile,
      email: email,
      address: document.getElementById('address').value.trim(),
      disease: document.getElementById('disease').value.trim(),
      createdAt: new Date().toISOString()
    };
    patients.push(patient);
    localStorage.setItem('patients', JSON.stringify(patients));
    patientCount = patients.length;
    patientCountEl.textContent = patientCount;

    // Show success message and update list
    showAlert(`Patient <strong>${escapeHtml(name)}</strong> registered successfully!`, 'success');
    renderPatients();
    form.reset();
  });

  // Render patients into table
  function renderPatients(){
    patientsTableBody.innerHTML = '';
    if(!patients.length){
      patientsTableBody.innerHTML = `<tr><td colspan="6" class="text-muted text-center">No patients registered yet.</td></tr>`;
      return;
    }
    const rows = patients.map(p => {
      return `<tr data-id="${p.id}">
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.age)}</td>
        <td>${escapeHtml(p.gender)}</td>
        <td>${escapeHtml(p.mobile)}</td>
        <td>${escapeHtml(p.disease || '-')}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary btn-view me-1" data-id="${p.id}"><i class="bi bi-eye-fill"></i></button>
          <button class="btn btn-sm btn-outline-danger btn-delete" data-id="${p.id}"><i class="bi bi-trash-fill"></i></button>
        </td>
      </tr>`;
    }).join('');
    patientsTableBody.innerHTML = rows;
  }

  // Handle delete via event delegation
  patientsTableBody.addEventListener('click', function(e){
    const viewBtn = e.target.closest('.btn-view');
    if(viewBtn){
      const id = viewBtn.getAttribute('data-id');
      showPatientModal(id);
      return;
    }
    const btn = e.target.closest('.btn-delete');
    if(!btn) return;
    const id = btn.getAttribute('data-id');
    deletePatient(id);
  });

  // Delete patient by id
  function deletePatient(id){
    if(!confirm('Delete this patient record?')) return;
    patients = patients.filter(p => p.id !== id);
    localStorage.setItem('patients', JSON.stringify(patients));
    patientCount = patients.length;
    patientCountEl.textContent = patientCount;
    renderPatients();
    showAlert('Patient record deleted.', 'warning');
  }

  // Show patient details in modal
  function showPatientModal(id){
    const p = patients.find(x => x.id === id);
    if(!p) return showAlert('Patient not found', 'danger');
    currentModalPatientId = id;
    modalName.textContent = p.name;
    modalAge.textContent = p.age;
    modalGender.textContent = p.gender;
    modalMobile.textContent = p.mobile;
    modalEmail.textContent = p.email || '-';
    modalAddress.textContent = p.address || '-';
    modalDisease.textContent = p.disease || '-';
    modalCreated.textContent = new Date(p.createdAt).toLocaleString();
    bsModal.show();
  }

  // Modal delete action
  modalDeleteBtn.addEventListener('click', function(){
    if(!currentModalPatientId) return;
    if(!confirm('Delete this patient record?')) return;
    deletePatient(currentModalPatientId);
    bsModal.hide();
  });

  // Export CSV
  function exportToCSV(){
    if(!patients.length) return showAlert('No patient records to export.', 'info');
    const header = ['Name','Age','Gender','Mobile','Email','Address','Disease','RegisteredAt'];
    const rows = patients.map(p => [p.name, p.age, p.gender, p.mobile, p.email || '', p.address || '', p.disease || '', p.createdAt]);
    const csvContent = [header, ...rows].map(r => r.map(cell => '"' + String(cell).replace(/"/g,'""') + '"').join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `patients_${new Date().toISOString().slice(0,19).replace(/[:T]/g,'_')}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  exportBtn.addEventListener('click', exportToCSV);

  // Clear all patients
  clearAllBtn.addEventListener('click', function(){
    if(!patients.length) return showAlert('No patient records to clear.', 'info');
    if(confirm('Clear all patient records?')){
      patients = [];
      localStorage.removeItem('patients');
      patientCount = 0;
      patientCountEl.textContent = patientCount;
      renderPatients();
      showAlert('All patient records cleared.', 'warning');
    }
  });

  // Reset counter (with confirmation)
  resetBtn.addEventListener('click', function(){
    if(confirm('Reset registered patient count to zero?')){
      patientCount = 0;
      localStorage.setItem('patientCount', '0');
      patientCountEl.textContent = '0';
      showAlert('Patient count has been reset.', 'warning');
    }
  });

  // Small helper to escape HTML in names
  function escapeHtml(unsafe){
    return unsafe.replace(/[&<>"']/g, function(m){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#039;'}[m];
    });
  }

  // Initial render
  renderPatients();
});
