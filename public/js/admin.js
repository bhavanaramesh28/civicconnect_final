// admin.js - admin dashboard: stats, filters, complaint table, detail popup and status updates.
const tbody = document.getElementById('rows');
const modal = document.getElementById('modal');
let current = []; // complaints currently shown

document.getElementById('f-category').innerHTML = '<option value="">All categories</option>' +
  CATEGORIES.map((c) => `<option>${c.name}</option>`).join('');

async function loadStats() {
  const s = await api('/api/admin/stats');
  document.getElementById('s-total').textContent = s.total;
  document.getElementById('s-pending').textContent = s.pending;
  document.getElementById('s-progress').textContent = s.inProgress;
  document.getElementById('s-resolved').textContent = s.resolved;
}

async function loadComplaints() {
  const params = new URLSearchParams({
    search: document.getElementById('f-search').value,
    category: document.getElementById('f-category').value,
    status: document.getElementById('f-status').value
  });
  try {
    current = (await api('/api/admin/complaints?' + params)).complaints;
  } catch (err) {
    // Session expired or not an admin -> go to the admin login page.
    return (location.href = 'admin-login.html');
  }
  if (!current.length) {
    tbody.innerHTML = '<tr><td colspan="6" class="empty">No complaints match these filters.</td></tr>';
    return;
  }
  tbody.innerHTML = current.map((c, i) => `<tr>
    <td><b>${esc(c.complaint_id)}</b></td><td>${esc(c.title)}</td><td>${esc(c.category)}</td>
    <td>${esc(c.citizen_name)}</td><td>${badge(c.status)}</td>
    <td><button class="btn btn-outline btn-sm" data-i="${i}">View</button></td></tr>`).join('');
}

tbody.addEventListener('click', (e) => {
  const btn = e.target.closest('button[data-i]');
  if (btn) openModal(current[btn.dataset.i]);
});

function openModal(c) {
  document.getElementById('m-body').innerHTML = `
    <h3 style="margin-bottom:2px">${esc(c.title)}</h3>
    <p class="meta" style="color:var(--muted);margin-bottom:12px">${esc(c.complaint_id)} &middot; ${badge(c.status)}</p>
    <p>${esc(c.description)}</p>
    <dl class="detail-grid">
      <div><dt>Category</dt><dd>${esc(c.category)}</dd></div>
      <div><dt>Location</dt><dd>${esc(c.location)}</dd></div>
      <div><dt>Citizen</dt><dd>${esc(c.citizen_name)} (${esc(c.citizen_email)})</dd></div>
      <div><dt>Submitted</dt><dd>${fmtDate(c.created_at)}</dd></div></dl>
    ${c.image ? `<img class="photo" src="/uploads/${esc(c.image)}" alt="Uploaded photo">` : '<p class="hint">No image uploaded.</p>'}
    <hr style="border:0;border-top:1px solid var(--line);margin:20px 0">
    <div class="alert" id="m-alert"></div>
    <div class="field"><label for="m-status">Status</label>
      <select id="m-status">${['Pending', 'In Progress', 'Resolved'].map((s) => `<option ${s === c.status ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
    <div class="field"><label for="m-response">Administrative response</label>
      <textarea id="m-response" maxlength="1000" placeholder="Tell the citizen what is being done...">${esc(c.admin_response || '')}</textarea></div>
    <div style="display:flex;gap:10px;flex-wrap:wrap">
      <button class="btn btn-primary" id="m-save">Save changes</button>
      <button class="btn btn-ok" id="m-resolve"><i class="fa-solid fa-circle-check"></i> Mark as resolved</button></div>`;
  modal.classList.add('open');

  const save = async (status) => {
    try {
      await api('/api/admin/complaints/' + encodeURIComponent(c.complaint_id), {
        method: 'PUT',
        body: { status, admin_response: document.getElementById('m-response').value }
      });
      modal.classList.remove('open');
      toast('Complaint ' + c.complaint_id + ' updated');
      loadStats(); loadComplaints();
    } catch (err) { showAlert(document.getElementById('m-alert'), 'error', err.message); }
  };
  document.getElementById('m-save').onclick = () => save(document.getElementById('m-status').value);
  document.getElementById('m-resolve').onclick = () => save('Resolved');
}

document.getElementById('m-close').onclick = () => modal.classList.remove('open');
modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.remove('open'); });
document.getElementById('filters').addEventListener('submit', (e) => { e.preventDefault(); loadComplaints(); });
document.getElementById('f-reset').onclick = () => {
  document.getElementById('filters').reset();
  loadComplaints();
};

loadStats();
loadComplaints();
