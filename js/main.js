/* ============================================================
   MEGACINEMA — Main JavaScript
   ============================================================ */

/* ─── Page Navigation ────────────────────────────────────── */
function showPage(pageName, linkEl) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('page-' + pageName).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  if (linkEl) linkEl.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ─── Navbar Scroll ──────────────────────────────────────── */
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── Hero Slider ────────────────────────────────────────── */
let currentSlide = 0;
const TOTAL_SLIDES = 3;

function goToSlide(n) {
  document.querySelectorAll('.hero-slide').forEach((s, i) => s.classList.toggle('active', i === n));
  document.querySelectorAll('.minimap-card').forEach((c, i) => c.classList.toggle('active', i === n));
  document.querySelectorAll('.indicator').forEach((d, i) => d.classList.toggle('active', i === n));
  currentSlide = n;
}

setInterval(() => goToSlide((currentSlide + 1) % TOTAL_SLIDES), 6000);

/* ─── Carousel Scroll ────────────────────────────────────── */
function scrollCarousel(id, dir) {
  document.getElementById(id).scrollBy({ left: dir * 220, behavior: 'smooth' });
}

/* ─── Toast Notification ─────────────────────────────────── */
function showToast(title, msg) {
  const t = document.getElementById('toast');
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-msg').textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

/* ─── Seat Grid Builder ──────────────────────────────────── */
const ROWS     = ['A','B','C','D','E','F','G','H','J','K'];
const COLS     = 10;
const VIP_ROWS = ['A','B'];
const TAKEN    = ['A2','A5','B3','B7','C1','C4','C9','D2','D6','E3','E8','F1','F4','G2','G5','H3','H8','J1','J5','K2','K6'];
let selectedSeats = [];

function buildSeats() {
  const grid = document.getElementById('seatsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  ROWS.forEach(row => {
    const rowEl = document.createElement('div');
    rowEl.className = 'seat-row';
    rowEl.innerHTML = `<div class="row-label">${row}</div><div class="seats" id="row-${row}"></div>`;
    grid.appendChild(rowEl);
    const seatsEl = rowEl.querySelector('.seats');

    if (row === 'J' || row === 'K') {
      // Couple seats
      for (let c = 1; c <= 4; c++) {
        seatsEl.appendChild(makeSeat(`${row}${c * 2 - 1}`, 'couple', 790, `${c * 2 - 1}–${c * 2}`));
      }
      const sp = document.createElement('div'); sp.style.width = '8px'; seatsEl.appendChild(sp);
      for (let c = 5; c <= 6; c++) {
        seatsEl.appendChild(makeSeat(`${row}${c * 2 - 1}`, 'couple', 790, `${c * 2 - 1}–${c * 2}`));
      }
    } else {
      for (let c = 1; c <= COLS; c++) {
        if (c === 4 || c === 8) { const sp = document.createElement('div'); sp.style.width = '12px'; seatsEl.appendChild(sp); }
        const isVip = VIP_ROWS.includes(row);
        seatsEl.appendChild(makeSeat(`${row}${c}`, isVip ? 'vip' : 'std', isVip ? 590 : 340, String(c)));
      }
    }
  });
}

function makeSeat(id, type, price, label) {
  const s = document.createElement('button');
  const taken = TAKEN.includes(id);
  s.className = `seat${type === 'vip' ? ' vip' : ''}${type === 'couple' ? ' couple' : ''}${taken ? ' taken' : ''}`;
  s.dataset.id    = id;
  s.dataset.type  = type;
  s.dataset.price = price;
  s.textContent   = label;
  if (!taken) s.addEventListener('click', () => toggleSeat(s));
  return s;
}

function toggleSeat(s) {
  const id = s.dataset.id;
  if (s.classList.contains('selected')) {
    s.classList.remove('selected');
    selectedSeats = selectedSeats.filter(x => x !== id);
  } else {
    if (selectedSeats.length >= 6) {
      showToast('⚠️ Max 6 seats', 'You can select up to 6 seats per booking.');
      return;
    }
    s.classList.add('selected');
    selectedSeats.push(id);
  }
  updateSummary();
}

/* ─── Snacks ─────────────────────────────────────────────── */
const snacks      = { pop: 0, combo: 0, ice: 0 };
const snackPrices = { pop: 89, combo: 299, ice: 59 };

function changeSnack(key, delta) {
  snacks[key] = Math.max(0, snacks[key] + delta);
  document.getElementById(key + '-qty').textContent = snacks[key];
  updateSummary();
}

/* ─── Promo Code ─────────────────────────────────────────── */
let promoActive = false;

function applyPromo() {
  const val = document.getElementById('promoInput').value.trim().toUpperCase();
  const msg = document.getElementById('promo-msg');
  if (val === 'MEGA20') {
    promoActive = true;
    msg.style.color = '#00c864';
    msg.textContent = '✅ Code applied — 20% discount!';
  } else if (val === 'MEGATHREE') {
    promoActive = false;
    msg.style.color = 'var(--muted)';
    msg.textContent = 'ℹ️ MEGATHREE applies for in-person 3-ticket purchase.';
  } else {
    promoActive = false;
    msg.style.color = 'var(--red)';
    msg.textContent = '❌ Invalid promo code.';
  }
  updateSummary();
}

/* ─── Order Summary ──────────────────────────────────────── */
function updateSummary() {
  const stdSeats = selectedSeats.filter(id => {
    const el = document.querySelector(`[data-id="${id}"]`);
    return el && el.dataset.type === 'std';
  });
  const vipSeats = selectedSeats.filter(id => {
    const el = document.querySelector(`[data-id="${id}"]`);
    return el && (el.dataset.type === 'vip' || el.dataset.type === 'couple');
  });

  const stdTotal   = stdSeats.length * 340;
  const vipTotal   = vipSeats.length * 590;
  const snackTotal = snacks.pop * 89 + snacks.combo * 299 + snacks.ice * 59;
  const booking    = 30;
  const subtotal   = stdTotal + vipTotal + snackTotal + booking;
  const disc       = promoActive ? Math.round(subtotal * 0.2) : 0;
  const total      = subtotal - disc;

  setText('std-count',   stdSeats.length);
  setText('std-price',   stdTotal);
  setText('vip-count',   vipSeats.length);
  setText('vip-price',   vipTotal);
  setText('snack-price', snackTotal);
  setText('discount',    disc);
  setText('total-price', total);
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

/* ─── Payment Handler ────────────────────────────────────── */
function handlePayment() {
  if (selectedSeats.length === 0) {
    showToast('⚠️ No seats selected', 'Please select at least one seat to continue.');
    return;
  }
  openTicket('Dune: Awakening', selectedSeats.join(' · '));
  showToast('🎉 Booking Confirmed!', `Your ${selectedSeats.length} seat(s) are reserved. Enjoy the show!`);
}

/* ─── Ticket Modal ───────────────────────────────────────── */
function openTicket(movie, seats) {
  document.getElementById('ticket-movie-name').textContent = movie;
  document.getElementById('ticket-seats').textContent      = seats || 'F5 · F6';
  buildQR();
  document.getElementById('ticketModal').classList.add('open');
}

function closeTicket() {
  document.getElementById('ticketModal').classList.remove('open');
}

function buildQR() {
  const box     = document.getElementById('qrBox');
  box.innerHTML = '';
  const pattern = [1,1,1,0,1,1,1,1,0,1,0,1,0,1,1,0,1,0,0,0,1,1,1,0,0,1,1,1,1,0,1,0,1,0,0,0,1,0,1,1,0,0,0,0,1,0,0,0,1];
  pattern.forEach(bit => {
    const cell = document.createElement('div');
    cell.className = bit ? 'qr-cell' : 'qr-cell qr-empty';
    box.appendChild(cell);
  });
}

/* ─── Admin Revenue Chart ────────────────────────────────── */
function buildAdminChart() {
  const chart = document.getElementById('revenueChart');
  if (!chart) return;
  const data = [
    { label: 'Mon', val: 68,  color: 'rgba(232,23,58,0.7)' },
    { label: 'Tue', val: 82,  color: 'rgba(232,23,58,0.8)' },
    { label: 'Wed', val: 55,  color: 'rgba(232,23,58,0.6)' },
    { label: 'Thu', val: 90,  color: 'rgba(232,23,58,0.85)' },
    { label: 'Fri', val: 95,  color: 'var(--red)' },
    { label: 'Sat', val: 100, color: 'var(--gold)' },
    { label: 'Sun', val: 88,  color: 'rgba(232,23,58,0.9)' },
  ];
  chart.innerHTML = '';
  data.forEach(d => {
    const wrap = document.createElement('div');
    wrap.className = 'bar-wrap';
    wrap.innerHTML = `
      <div class="bar" style="height:${d.val}%;background:${d.color}" title="฿${Math.round(d.val * 2.85)}k"></div>
      <div class="bar-label">${d.label}</div>`;
    chart.appendChild(wrap);
  });
}

/* ─── Chart Filter Tabs ──────────────────────────────────── */
function initChartFilters() {
  document.querySelectorAll('.chart-filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.chart-filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
}

/* ─── Countdown Timer ────────────────────────────────────── */
function startCountdown(daysOffset) {
  let totalSec = daysOffset * 86400 + 8 * 3600 + 42 * 60 + 15;
  setInterval(() => {
    totalSec = Math.max(0, totalSec - 1);
    const d = Math.floor(totalSec / 86400);
    const h = Math.floor((totalSec % 86400) / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    setText('cm1-d', String(d).padStart(2, '0'));
    setText('cm1-h', String(h).padStart(2, '0'));
    setText('cm1-m', String(m).padStart(2, '0'));
    setText('cm1-s', String(s).padStart(2, '0'));
  }, 1000);
}

/* ─── Init ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildSeats();
  buildAdminChart();
  initChartFilters();
  updateSummary();
  startCountdown(14);
  setTimeout(() => showToast('🎬 Welcome to MegaCinema!', 'Book tickets, explore movies & more.'), 1500);
});
