// contact.js - sends the contact form to the server.
const form = document.getElementById('contact-form');
const alertBox = document.getElementById('alert');
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert(alertBox);
  try {
    const res = await api('/api/contact', { method: 'POST', body: Object.fromEntries(new FormData(form)) });
    showAlert(alertBox, 'success', res.message);
    form.reset();
  } catch (err) { showAlert(alertBox, 'error', err.message); }
});
