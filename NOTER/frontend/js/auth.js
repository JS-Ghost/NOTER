/**
 * Authentication Page JavaScript
 * Handles form submission, validation, and API communication
 */

const API_URL = 'http://localhost:5000/api';

// Toggle between login and register forms
function toggleForms() {
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');

  loginForm.classList.toggle('active');
  registerForm.classList.toggle('active');
}

// Handle institution checkbox
document.addEventListener('DOMContentLoaded', () => {
  const newInstitutionCheckbox = document.getElementById('newInstitution');
  const institutionSelect = document.getElementById('institution');
  const institutionNew = document.getElementById('institutionNew');

  if (newInstitutionCheckbox) {
    newInstitutionCheckbox.addEventListener('change', () => {
      if (newInstitutionCheckbox.checked) {
        institutionSelect.style.display = 'none';
        institutionNew.style.display = 'block';
        institutionSelect.value = '';
      } else {
        institutionSelect.style.display = 'block';
        institutionNew.style.display = 'none';
        institutionNew.value = '';
      }
    });
  }

  // Load institutions
  loadInstitutions();

  // Login form submission
  document.getElementById('loginFormElement').addEventListener('submit', handleLogin);

  // Register form submission
  document.getElementById('registerFormElement').addEventListener('submit', handleRegister);
});

/**
 * Load institutions from API
 */
async function loadInstitutions() {
  try {
    const response = await fetch(`${API_URL}/auth/institutions`);
    const data = await response.json();

    const select = document.getElementById('institution');
    const defaultOption = select.options[0];

    select.innerHTML = '';
    select.appendChild(defaultOption);

    data.institutions.forEach(institution => {
      const option = document.createElement('option');
      option.value = institution.displayName;
      option.textContent = institution.displayName;
      select.appendChild(option);
    });
  } catch (error) {
    console.error('Error loading institutions:', error);
    showErrorMessage('Failed to load institutions. Please refresh the page.');
  }
}

/**
 * Handle login
 */
async function handleLogin(e) {
  e.preventDefault();

  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;

  // Clear previous errors
  clearFormErrors('loginForm');

  // Validation
  if (!username || !password) {
    showFormError('loginForm', 'Username and password are required');
    return;
  }

  const submitBtn = event.target.querySelector('button[type="submit"]');
  submitBtn.classList.add('loading');
  submitBtn.disabled = true;

  try {
    const response = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      showFormError('loginForm', data.message || 'Login failed');
      return;
    }

    // Store token and user data
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    // Show success and redirect
    showSuccessMessage('Login successful! Redirecting...');
    setTimeout(() => {
      window.location.href = 'home.html';
    }, 1500);
  } catch (error) {
    console.error('Login error:', error);
    showFormError('loginForm', 'An error occurred. Please try again.');
  } finally {
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
  }
}

/**
 * Handle registration
 */
async function handleRegister(e) {
  e.preventDefault();

  const newInstitutionCheckbox = document.getElementById('newInstitution');
  const institutionTarget = newInstitutionCheckbox.checked
    ? document.getElementById('institutionNew')
    : document.getElementById('institution');

  const formData = {
    institutionName: institutionTarget.value.trim(),
    studentId: document.getElementById('studentId').value.trim(),
    email: document.getElementById('regEmail').value.trim().toLowerCase(),
    username: document.getElementById('regUsername').value.trim().toLowerCase(),
    password: document.getElementById('regPassword').value,
    department: document.getElementById('department').value.trim(),
    batch: document.getElementById('batch').value.trim(),
  };

  // Clear previous errors
  clearFormErrors('registerForm');

  // Validation
  if (!formData.institutionName) {
    showFieldError('registerForm', 'Select or enter your institution');
    return;
  }

  if (!formData.studentId) {
    showFieldError('registerForm', 'Student ID is required');
    return;
  }

  // Validate email
  const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (!emailRegex.test(formData.email)) {
    showFieldError('registerForm', 'Invalid email format');
    return;
  }

  if (!formData.username || formData.username.length < 3) {
    showFieldError('registerForm', 'Username must be at least 3 characters');
    return;
  }

  if (!formData.password || formData.password.length < 6) {
    showFieldError('registerForm', 'Password must be at least 6 characters');
    return;
  }

  const submitBtn = event.target.querySelector('button[type="submit"]');
  submitBtn.classList.add('loading');
  submitBtn.disabled = true;

  try {
    const response = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      showFieldError('registerForm', data.message || 'Registration failed');
      return;
    }

    // Store token and user data
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));

    // Show success and redirect
    showSuccessMessage('Registration successful! Redirecting...');
    setTimeout(() => {
      window.location.href = 'home.html';
    }, 1500);
  } catch (error) {
    console.error('Registration error:', error);
    showFieldError('registerForm', 'An error occurred. Please try again.');
  } finally {
    submitBtn.classList.remove('loading');
    submitBtn.disabled = false;
  }
}

/**
 * Show error message in a form field
 */
function showFieldError(formContainerId, message) {
  const formContainer = document.getElementById(formContainerId);
  const firstErrorSpan = formContainer.querySelector('.error-message');
  if (firstErrorSpan) {
    firstErrorSpan.textContent = message;
  }
}

/**
 * Show error message for the entire form
 */
function showFormError(formContainerId, message) {
  const formContainer = document.getElementById(formContainerId);
  const errorSpan = formContainer.querySelector('.error-message');
  if (errorSpan) {
    errorSpan.textContent = message;
  }
}

/**
 * Clear all error messages from a form
 */
function clearFormErrors(formContainerId) {
  const formContainer = document.getElementById(formContainerId);
  const errorSpans = formContainer.querySelectorAll('.error-message');
  errorSpans.forEach(span => {
    span.textContent = '';
  });
}

/**
 * Show success message
 */
function showSuccessMessage(message) {
  // You can add a toast notification library later
  console.log('Success:', message);
}

/**
 * Show error message
 */
function showErrorMessage(message) {
  console.error('Error:', message);
}

// Check if user is already logged in
window.addEventListener('load', () => {
  const token = localStorage.getItem('token');
  if (token) {
    window.location.href = 'home.html';
  }
});
