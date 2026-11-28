// auth.js - handles register, citizen login, admin login forms, and demo auto-fill.
const form = document.querySelector('form[data-auth]');
const alertBox = document.getElementById('alert');
const mode = form ? form.dataset.auth : null; // "register", "login" or "admin-login"

if (new URLSearchParams(location.search).get('registered')) {
  showAlert(alertBox, 'success', 'Account created successfully! Please log in.');
}

// --------------------------------------------------------------------------
// Form Submission
// --------------------------------------------------------------------------
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    hideAlert(alertBox);
    const body = Object.fromEntries(new FormData(form));

    if (mode === 'register' && body.password !== body.confirm) {
      return showAlert(alertBox, 'error', 'Passwords do not match.');
    }
    const btn = form.querySelector('button[type=submit]');
    if (btn) btn.disabled = true;
    try {
      await api('/api/auth/' + mode, { method: 'POST', body });
      if (mode === 'register') {
        location.href = '/login?registered=1';
      } else if (mode === 'login') {
        // First entry login -> proceeds directly to home page as requested
        location.href = '/home';
      } else {
        location.href = '/admin';
      }
    } catch (err) {
      showAlert(alertBox, 'error', err.message);
      if (btn) btn.disabled = false;
    }
  });
}

// --------------------------------------------------------------------------
// Demo Credentials Auto-Fill Handlers
// --------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
  // Demo fill on Citizen Login
  const demoCitizenBtn = document.getElementById('demo-fill-citizen');
  if (demoCitizenBtn) {
    demoCitizenBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('email');
      const passInput = document.getElementById('password');
      if (emailInput && passInput) {
        emailInput.value = 'asha@test.com';
        passInput.value = 'Citizen@123';
        toast('Loaded Citizen Demo Credentials!');
      }
    });
  }

  // Demo fill on Admin Login
  const demoAdminBtn = document.getElementById('demo-fill-admin');
  if (demoAdminBtn) {
    demoAdminBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('email');
      const passInput = document.getElementById('password');
      if (emailInput && passInput) {
        emailInput.value = 'admin@civicconnect.com';
        passInput.value = 'Admin@123';
        toast('Loaded Admin Demo Credentials!');
      }
    });
  }

  // Quick-fill on Register Page
  const demoRegisterBtn = document.getElementById('demo-fill-register');
  if (demoRegisterBtn) {
    demoRegisterBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('name');
      const emailInput = document.getElementById('email');
      const passInput = document.getElementById('password');
      const confirmInput = document.getElementById('confirm');
      const rand = Math.floor(100 + Math.random() * 900);
      if (nameInput) nameInput.value = 'Asha Demo Citizen ' + rand;
      if (emailInput) emailInput.value = `citizen${rand}@test.com`;
      if (passInput) passInput.value = 'Citizen@123';
      if (confirmInput) confirmInput.value = 'Citizen@123';
      toast('Generated sample Citizen details!');
    });
  }
});
