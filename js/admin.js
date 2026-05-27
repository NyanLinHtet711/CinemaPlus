/* ============================================================
   MEGACINEMA — Admin Page JavaScript
   ============================================================ */

/* ─── Revenue Bar Chart ──────────────────────────────────── */
function buildChart() {
  const chart = document.getElementById('revenueChart');
  if (!chart) return;

  const data = [
    { label: 'Mon', pct: 68,  color: 'rgba(232,23,58,0.65)' },
    { label: 'Tue', pct: 82,  color: 'rgba(232,23,58,0.75)' },
    { label: 'Wed', pct: 55,  color: 'rgba(232,23,58,0.55)' },
    { label: 'Thu', pct: 90,  color: 'rgba(232,23,58,0.85)' },
    { label: 'Fri', pct: 95,  color: 'var(--red)' },
    { label: 'Sat', pct: 100, color: 'var(--gold)' },
    { label: 'Sun', pct: 88,  color: 'rgba(232,23,58,0.9)' },
  ];

  chart.innerHTML = '';
  data.forEach(d => {
    const wrap = document.createElement('div');
    wrap.className = 'bar-wrap';
    wrap.innerHTML = `
      <div class="bar"
        style="height:${d.pct}%; background:${d.color}"
        title="฿${Math.round(d.pct * 2.85)}k">
      </div>
      <div class="bar-label">${d.label}</div>`;
    chart.appendChild(wrap);
  });
}

/* ─── Chart Tab Switching ────────────────────────────────── */
function initChartTabs() {
  document.querySelectorAll('.chart-tab').forEach(tab => {
    tab.addEventListener('click', function () {
      document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      // In a real app you'd reload chart data here
    });
  });
}

/* ─── Init ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildChart();
  initChartTabs();
});
