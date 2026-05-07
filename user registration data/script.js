// script.js — handles form validation, storage, and display

// Local storage key
const STORAGE_KEY = 'users_registration_v1';

// Helper: get users array from localStorage
function getUsers(){
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

// Helper: save users array to localStorage
function saveUsers(users){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
}

// Validate mobile: exactly 10 digits
function isValidMobile(mobile){
  return /^\d{10}$/.test(mobile);
}

// On index.html: handle form submit
document.addEventListener('DOMContentLoaded', ()=>{
  const form = document.getElementById('registrationForm');
  if(form){
    // Remove default gender feedback unless missing
    const genderFeedback = document.getElementById('genderFeedback');

    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      e.stopPropagation();

      // Basic HTML5 validation
      if(!form.checkValidity()){
        form.classList.add('was-validated');
        return;
      }

      // Collect values
      const data = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        dob: document.getElementById('dob').value,
        gender: document.querySelector('input[name="gender"]:checked') ? document.querySelector('input[name="gender"]:checked').value : '',
        mobile: document.getElementById('mobile').value.trim(),
        email: document.getElementById('email').value.trim()
      };

      // Additional validation
      let valid = true;
      if(!data.gender){
        genderFeedback.style.display = 'block';
        valid = false;
      } else {
        genderFeedback.style.display = 'none';
      }

      if(!isValidMobile(data.mobile)){
        document.getElementById('mobile').classList.add('is-invalid');
        valid = false;
      } else {
        document.getElementById('mobile').classList.remove('is-invalid');
      }

      // email uses browser validation; ensure non-empty
      if(!data.email){
        document.getElementById('email').classList.add('is-invalid');
        valid = false;
      }

      if(!valid) return;

      // Save to localStorage
      const users = getUsers();
      users.push(data);
      saveUsers(users);

      // Show success (simple) and reset
      form.reset();
      form.classList.remove('was-validated');

      // Redirect to display page
      window.location.href = 'display.html';
    });
  }

  // If on display.html, render table
  const usersTableBody = document.querySelector('#usersTable tbody');
  if(usersTableBody){
    function render(){
      const users = getUsers();
      usersTableBody.innerHTML = '';
      const noData = document.getElementById('noData');
      const table = document.getElementById('usersTable');
      if(users.length === 0){
        noData.style.display = 'block';
        table.style.display = 'none';
        return;
      }
      noData.style.display = 'none';
      table.style.display = '';

      users.forEach((u, i)=>{
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${i+1}</td>
          <td>${escapeHtml(u.firstName)}</td>
          <td>${escapeHtml(u.lastName)}</td>
          <td>${escapeHtml(u.dob)}</td>
          <td>${escapeHtml(u.gender)}</td>
          <td>${escapeHtml(u.mobile)}</td>
          <td>${escapeHtml(u.email)}</td>
        `;
        usersTableBody.appendChild(tr);
      });
    }

    // Clear all button
    const clearBtn = document.getElementById('clearAll');
    if(clearBtn){
      clearBtn.addEventListener('click', ()=>{
        if(confirm('Are you sure you want to remove all registrations?')){
          localStorage.removeItem(STORAGE_KEY);
          render();
        }
      });
    }

    render();
  }
});

// Very small helper to avoid HTML injection when rendering
function escapeHtml(str){
  if(!str) return '';
  return String(str)
    .replaceAll('&','&amp;')
    .replaceAll('<','&lt;')
    .replaceAll('>','&gt;')
    .replaceAll('"','&quot;')
    .replaceAll("'","&#039;");
}
