// report.js - fills the report form, validates it and sends it (with the image) to the server.
const form = document.getElementById('report-form');
const alertBox = document.getElementById('alert');
const select = document.getElementById('category');

select.innerHTML = '<option value="">Choose a category</option>' +
  CATEGORIES.map((c) => `<option>${c.name}</option>`).join('');
const preselect = new URLSearchParams(location.search).get('category');
if (preselect) select.value = preselect;

document.getElementById('date').value = new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' });

// Show the logged-in citizen's name (read-only).
api('/api/auth/me').then((d) => { if (d.user) document.getElementById('name').value = d.user.name; });

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  hideAlert(alertBox);

  // Quick checks in the browser (the server checks again).
  const file = document.getElementById('image').files[0];
  if (file && !['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.type)) {
    return showAlert(alertBox, 'error', 'Only JPG, PNG, WEBP or GIF images are allowed.');
  }
  if (file && file.size > 3 * 1024 * 1024) return showAlert(alertBox, 'error', 'Image is too large. Maximum size is 3 MB.');

  const data = new FormData();
  ['category', 'title', 'description', 'location'].forEach((f) => data.append(f, form.elements[f].value));
  if (file) data.append('image', file);

  const btn = form.querySelector('button[type=submit]');
  btn.disabled = true;
  try {
    const res = await api('/api/complaints', { method: 'POST', body: data });
    document.getElementById('form-view').style.display = 'none';
    document.getElementById('done-id').textContent = res.complaintId;
    document.getElementById('done-track').href = 'track.html?id=' + encodeURIComponent(res.complaintId);
    document.getElementById('done-view').style.display = 'block';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    showAlert(alertBox, 'error', err.message);
    btn.disabled = false;
  }
});
