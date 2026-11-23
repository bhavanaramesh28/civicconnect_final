// track.js - looks up a complaint by ID and draws its status timeline.
const form = document.getElementById('track-form');
const input = document.getElementById('track-id');
const alertBox = document.getElementById('alert');
const result = document.getElementById('result');

async function lookup(id) {
  hideAlert(alertBox);
  result.innerHTML = '';
  try {
    const { complaint: c } = await api('/api/complaints/track/' + encodeURIComponent(id));
    const level = { 'Pending': 1, 'In Progress': 2, 'Resolved': 3 }[c.status];
    const step = (n, label) => `<div class="tl-step ${level >= n ? 'done' : ''}">${label}</div>`;
    result.innerHTML = `<div class="card">
      <div style="display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;align-items:center">
        <h3 style="margin:0">${esc(c.complaint_id)}</h3>${badge(c.status)}</div>
      <div class="timeline">${step(1, 'Received')}${step(2, 'In progress')}${step(3, 'Resolved')}</div>
      <h3>${esc(c.title)}</h3><p>${esc(c.description)}</p>
      <dl class="detail-grid">
        <div><dt>Category</dt><dd>${esc(c.category)}</dd></div>
        <div><dt>Location</dt><dd>${esc(c.location)}</dd></div>
        <div><dt>Submitted</dt><dd>${fmtDate(c.created_at)}</dd></div>
        <div><dt>Last updated</dt><dd>${fmtDate(c.updated_at)}</dd></div></dl>
      ${c.image ? `<img class="photo" src="/uploads/${esc(c.image)}" alt="Photo of the issue">` : ''}
      ${c.admin_response ? `<div class="response-box"><b><i class="fa-solid fa-comment-dots"></i> Response from the administrator</b><p style="margin:6px 0 0">${esc(c.admin_response)}</p></div>` : ''}
    </div>`;
  } catch (err) {
    showAlert(alertBox, 'error', err.message);
  }
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const id = input.value.trim();
  if (id) { history.replaceState(null, '', '?id=' + encodeURIComponent(id)); lookup(id); }
});

const initial = new URLSearchParams(location.search).get('id');
if (initial) { input.value = initial; lookup(initial); }
