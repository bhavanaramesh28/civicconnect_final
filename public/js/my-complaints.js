// my-complaints.js - lists the logged-in citizen's complaints.
(async () => {
  const list = document.getElementById('list');
  try {
    const { complaints } = await api('/api/complaints/mine');
    const count = (s) => complaints.filter((c) => c.status === s).length;
    document.getElementById('c-total').textContent = complaints.length;
    document.getElementById('c-pending').textContent = count('Pending');
    document.getElementById('c-progress').textContent = count('In Progress');
    document.getElementById('c-resolved').textContent = count('Resolved');

    if (!complaints.length) {
      list.innerHTML = `<div class="card empty"><i class="fa-regular fa-folder-open"></i>
        <p>You have not reported anything yet.</p><a class="btn btn-primary" href="report.html">Report your first issue</a></div>`;
      return;
    }
    list.innerHTML = complaints.map((c) => `
      <div class="card complaint">
        <div>
          <h3>${esc(c.title)}</h3>
          <div class="meta"><i class="fa-solid fa-hashtag"></i>${esc(c.complaint_id)} &nbsp; <i class="fa-solid fa-tag"></i>${esc(c.category)}</div>
          <div class="meta"><i class="fa-solid fa-location-dot"></i>${esc(c.location)} &nbsp; <i class="fa-regular fa-clock"></i>${fmtDate(c.created_at)}</div>
        </div>
        <div class="side">${badge(c.status)}
          <a class="btn btn-outline btn-sm" href="track.html?id=${encodeURIComponent(c.complaint_id)}">Track</a></div>
      </div>`).join('');
  } catch (err) {
    list.innerHTML = `<div class="alert alert-error show">${esc(err.message)}</div>`;
  }
})();
