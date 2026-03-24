// ─── Chart Tab Interaction ───────────────────────────────────────────────────
document.querySelectorAll('.chart-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ─── Sidebar Nav Interaction ─────────────────────────────────────────────────
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
    item.classList.add('active');
  });
});

// ─── Live Clock ───────────────────────────────────────────────────────────────
function updateTime() {
  const d = new Date();
  const opts = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const el = document.querySelector('.page-sub');
  if (el) {
    el.textContent = d.toLocaleDateString('en-US', opts) + ' · Store: NexusPro Gaming';
  }
}
updateTime();
setInterval(updateTime, 60000);

// ─── KPI Fade-in Animation ────────────────────────────────────────────────────
document.querySelectorAll('.kpi-value').forEach(el => {
  const raw = el.textContent.trim();
  const isNum = raw.startsWith('$') || /^\d/.test(raw);
  if (!isNum) return;
  el.style.opacity = '0';
  setTimeout(() => {
    el.style.transition = 'opacity 0.4s ease';
    el.style.opacity = '1';
  }, 200 + Math.random() * 300);
});
