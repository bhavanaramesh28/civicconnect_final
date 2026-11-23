// auth.js - handles the register, citizen login and admin login forms.
const form = document.querySelector('form[data-auth]');
const alertBox = document.getElementById('alert');
const mode = form.dataset.auth; // "register", "login" or "admin-login"

if (new URLSearchParams(location.search).get('registered')) {
  showAlert(alertBox, 'success', 'Account created. Please log in.');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert(alertBox);
  const body = Object.fromEntries(new FormData(form));

  if (mode === 'register' && body.password !== body.confirm) {
    return showAlert(alertBox, 'error', 'Passwords do not match.');
  }
  const btn = form.querySelector('button[type=submit]');
  btn.disabled = true;
  try {
    await api('/api/auth/' + mode, { method: 'POST', body });
    if (mode === 'register') location.href = 'login.html?registered=1';
    else if (mode === 'login') location.href = 'my-complaints.html';
    else location.href = 'admin-dashboard.html';
  } catch (err) {
    showAlert(alertBox, 'error', err.message);
    btn.disabled = false;
  }
});
