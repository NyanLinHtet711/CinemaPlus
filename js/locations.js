/* ============================================================
   MEGACINEMA — Locations Page JavaScript
   ============================================================ */

function filterLocations(tag, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('#locationsGrid .location-card').forEach(card => {
    const tags = card.dataset.tags || '';
    card.classList.toggle('hidden', tag !== 'all' && !tags.includes(tag));
  });
}
