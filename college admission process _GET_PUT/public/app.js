const API_BASE = '/api/students';

const studentForm = document.getElementById('studentForm');
const studentTableBody = document.getElementById('studentTableBody');
const statusMsg = document.getElementById('statusMsg');
const recordCount = document.getElementById('recordCount');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelEditBtn = document.getElementById('cancelEditBtn');
const refreshBtn = document.getElementById('refreshBtn');
const studentIdField = document.getElementById('studentId');

const fields = {
  studentName: document.getElementById('studentName'),
  email: document.getElementById('email'),
  mobileNumber: document.getElementById('mobileNumber'),
  course: document.getElementById('course'),
  address: document.getElementById('address'),
  percentage: document.getElementById('percentage')
};

const setStatus = (message, color = '#8a5a00') => {
  statusMsg.textContent = message;
  statusMsg.style.color = color;
};

const clearForm = () => {
  studentForm.reset();
  studentIdField.value = '';
  formTitle.textContent = 'Add New Student';
  submitBtn.textContent = 'Create Student';
  cancelEditBtn.classList.add('hidden');
};

const fillFormForEdit = (student) => {
  studentIdField.value = student._id;
  fields.studentName.value = student.studentName || '';
  fields.email.value = student.email || '';
  fields.mobileNumber.value = student.mobileNumber || '';
  fields.course.value = student.course || '';
  fields.address.value = student.address || '';
  fields.percentage.value = student.percentage ?? '';

  formTitle.textContent = 'Edit Student';
  submitBtn.textContent = 'Update Student';
  cancelEditBtn.classList.remove('hidden');
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const getFormData = () => ({
  studentName: fields.studentName.value.trim(),
  email: fields.email.value.trim(),
  mobileNumber: fields.mobileNumber.value.trim(),
  course: fields.course.value.trim(),
  address: fields.address.value.trim(),
  percentage: Number(fields.percentage.value)
});

const renderRows = (students) => {
  if (!students.length) {
    studentTableBody.innerHTML =
      '<tr><td colspan="7">No records found. Add your first student above.</td></tr>';
    return;
  }

  studentTableBody.innerHTML = students
    .map(
      (student) => `
      <tr>
        <td>${student.studentName || ''}</td>
        <td>${student.email || ''}</td>
        <td>${student.mobileNumber || ''}</td>
        <td>${student.course || ''}</td>
        <td>${student.percentage ?? ''}</td>
        <td>${student.address || ''}</td>
        <td>
          <div class="actions-col">
            <button class="btn secondary" data-action="edit" data-id="${student._id}">Edit</button>
            <button class="btn danger" data-action="delete" data-id="${student._id}">Delete</button>
          </div>
        </td>
      </tr>
    `
    )
    .join('');
};

const loadStudents = async () => {
  setStatus('Loading records...');

  try {
    const response = await fetch(API_BASE);
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to fetch students.');
    }

    const students = result.data || [];
    renderRows(students);
    recordCount.textContent = `${students.length} records`;
    setStatus('Records loaded successfully.', '#0b6d62');
  } catch (error) {
    setStatus(error.message, '#c71f37');
  }
};

const createStudent = async (payload) => {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return response.json().then((data) => ({ ok: response.ok, status: response.status, data }));
};

const updateStudent = async (id, payload) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return response.json().then((data) => ({ ok: response.ok, status: response.status, data }));
};

const deleteStudent = async (id) => {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE'
  });
  return response.json().then((data) => ({ ok: response.ok, status: response.status, data }));
};

studentForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const payload = getFormData();
  const editId = studentIdField.value;

  try {
    setStatus(editId ? 'Updating student...' : 'Creating student...');

    const result = editId
      ? await updateStudent(editId, payload)
      : await createStudent(payload);

    if (!result.ok) {
      throw new Error(result.data.message || result.data.error || 'Operation failed.');
    }

    setStatus(result.data.message || 'Operation successful.', '#0b6d62');
    clearForm();
    await loadStudents();
  } catch (error) {
    setStatus(error.message, '#c71f37');
  }
});

cancelEditBtn.addEventListener('click', () => {
  clearForm();
  setStatus('Edit canceled.');
});

refreshBtn.addEventListener('click', loadStudents);

studentTableBody.addEventListener('click', async (event) => {
  const target = event.target;

  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const id = target.dataset.id;
  const action = target.dataset.action;

  if (!id || !action) {
    return;
  }

  if (action === 'edit') {
    try {
      setStatus('Fetching selected record...');
      const response = await fetch(`${API_BASE}/${id}`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Failed to fetch selected student.');
      }

      fillFormForEdit(result.data);
      setStatus('Record loaded for editing.', '#0b6d62');
    } catch (error) {
      setStatus(error.message, '#c71f37');
    }
  }

  if (action === 'delete') {
    const confirmed = window.confirm('Are you sure you want to delete this student record?');
    if (!confirmed) {
      return;
    }

    try {
      setStatus('Deleting record...');
      const result = await deleteStudent(id);

      if (!result.ok) {
        throw new Error(result.data.message || 'Failed to delete record.');
      }

      setStatus(result.data.message || 'Record deleted successfully.', '#0b6d62');
      await loadStudents();
    } catch (error) {
      setStatus(error.message, '#c71f37');
    }
  }
});

loadStudents();
