/* ============================================================
   MEGACINEMA — Home Page JavaScript
   ============================================================ */

/* ─── Hero Slider ────────────────────────────────────────── */
let currentSlide = 0;
const TOTAL_SLIDES = 3;

function goToSlide(n) {
  document.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('active', i === n));
  document.querySelectorAll('.minimap-card').forEach((c, i) => c.classList.toggle('active', i === n));
  document.querySelectorAll('.indicator').forEach((d, i)  => d.classList.toggle('active', i === n));
  currentSlide = n;
}

// Auto-advance every 6 seconds
setInterval(() => goToSlide((currentSlide + 1) % TOTAL_SLIDES), 6000);

/* ─── Welcome Toast ──────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => showToast('🎬 Welcome to MegaCinema!', 'Book tickets, explore movies & more.'), 1500);
});
