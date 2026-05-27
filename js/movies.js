/* ============================================================
   MEGACINEMA — Movies Page JavaScript
   ============================================================ */

/* ─── Date Tab Switching ─────────────────────────────────── */
document.querySelectorAll('.date-tab').forEach(tab => {
  tab.addEventListener('click', function () {
    document.querySelectorAll('.date-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
  });
});

/* ─── Trailer Toggle ─────────────────────────────────────── */
function toggleTrailer() {
  showToast('🎬 Trailer', 'Trailer playback requires a video hosting integration.');
}

/* ─── Countdown Timer ────────────────────────────────────── */
function startCountdown() {
  let totalSec = 14 * 86400 + 8 * 3600 + 42 * 60 + 15;

  setInterval(() => {
    totalSec = Math.max(0, totalSec - 1);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;

    const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = String(v).padStart(2, '0'); };
    set('cm1-d', d); set('cm1-h', h); set('cm1-m', m); set('cm1-s', s);
  }, 1000);
}

document.addEventListener('DOMContentLoaded', startCountdown);
