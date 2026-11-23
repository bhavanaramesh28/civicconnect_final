// home.js - category cards, live statistics and the hero tracking box.
document.getElementById('category-cards').innerHTML = CATEGORIES.map((c) => `
  <a class="card cat-card" href="report.html?category=${encodeURIComponent(c.name)}">
    <div class="icon"><i class="fa-solid ${c.icon}"></i></div><h3>${c.name}</h3><p>${c.text}</p></a>`).join('');

document.getElementById('hero-track').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = document.getElementById('hero-id').value.trim();
  if (id) location.href = 'track.html?id=' + encodeURIComponent(id);
});

(async () => {
  try {
    const s = await api('/api/stats');
    document.getElementById('st-total').textContent = s.total;
    document.getElementById('st-resolved').textContent = s.resolved;
    document.getElementById('st-progress').textContent = s.inProgress;
    document.getElementById('st-citizens').textContent = s.citizens;
  } catch (e) { /* leave the zeros */ }
})();
