/* ============================================================
   MEGACINEMA — Booking Page JavaScript
   ============================================================ */

/* ─── Seat Configuration ─────────────────────────────────── */
const ROWS      = ['A','B','C','D','E','F','G','H','J','K'];
const COLS      = 10;
const VIP_ROWS  = ['A','B'];
const TAKEN     = ['A2','A5','B3','B7','C1','C4','C9','D2','D6','E3','E8','F1','F4','G2','G5','H3','H8','J1','J5','K2','K6'];
let selectedSeats = [];

/* ─── Build Seat Grid ────────────────────────────────────── */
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
      const spacer = document.createElement('div');
      spacer.style.width = '8px';
      seatsEl.appendChild(spacer);
      for (let c = 5; c <= 6; c++) {
        seatsEl.appendChild(makeSeat(`${row}${c * 2 - 1}`, 'couple', 790, `${c * 2 - 1}–${c * 2}`));
      }
    } else {
      for (let c = 1; c <= COLS; c++) {
        // Aisle gaps
        if (c === 4 || c === 8) {
          const spacer = document.createElement('div');
          spacer.style.width = '12px';
          seatsEl.appendChild(spacer);
        }
        const isVip = VIP_ROWS.includes(row);
        seatsEl.appendChild(makeSeat(`${row}${c}`, isVip ? 'vip' : 'std', isVip ? 590 : 340, String(c)));
      }
    }
  });
}

function makeSeat(id, type, price, label) {
  const btn   = document.createElement('button');
  const taken = TAKEN.includes(id);
  const classes = ['seat'];
  if (type === 'vip')    classes.push('vip');
  if (type === 'couple') classes.push('couple');
  if (taken)             classes.push('taken');

  btn.className    = classes.join(' ');
  btn.dataset.id   = id;
  btn.dataset.type = type;
  btn.dataset.price = price;
  btn.textContent  = label;

  if (!taken) btn.addEventListener('click', () => toggleSeat(btn));
  return btn;
}

function toggleSeat(btn) {
  const id = btn.dataset.id;
  if (btn.classList.contains('selected')) {
    btn.classList.remove('selected');
    selectedSeats = selectedSeats.filter(x => x !== id);
  } else {
    if (selectedSeats.length >= 6) {
      showToast('⚠️ Max 6 seats', 'You can select up to 6 seats per booking.');
      return;
    }
    btn.classList.add('selected');
    selectedSeats.push(id);
  }
  updateSummary();
}

/* ─── Snack State ────────────────────────────────────────── */
const snacks      = { pop: 0, combo: 0, ice: 0 };
const snackPrices = { pop: 89, combo: 299, ice: 59 };

function changeSnack(key, delta) {
  snacks[key] = Math.max(0, snacks[key] + delta);
  const el = document.getElementById(key + '-qty');
  if (el) el.textContent = snacks[key];
  updateSummary();
}

/* ─── Promo Code ─────────────────────────────────────────── */
let promoActive = false;

function applyPromo() {
  const input = document.getElementById('promoInput');
  const msg   = document.getElementById('promo-msg');
  if (!input || !msg) return;

  const code = input.value.trim().toUpperCase();

  if (code === 'MEGA20') {
    promoActive    = true;
    msg.style.color = '#00c864';
    msg.textContent = '✅ Code applied — 20% off!';
  } else if (code === 'MEGATHREE') {
    promoActive    = false;
    msg.style.color = 'var(--muted)';
    msg.textContent = 'ℹ️ MEGATHREE applies for 3-ticket in-person purchase.';
  } else {
    promoActive    = false;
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

  set('std-count',   stdSeats.length);
  set('std-price',   stdTotal);
  set('vip-count',   vipSeats.length);
  set('vip-price',   vipTotal);
  set('snack-price', snackTotal);
  set('discount',    disc);
  set('total-price', total);
}

function set(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

/* ─── Payment Handler ────────────────────────────────────── */
function handlePayment() {
  if (selectedSeats.length === 0) {
    showToast('⚠️ No seats selected', 'Please pick at least one seat to continue.');
    return;
  }
  openTicket('Dune: Awakening', selectedSeats.join(' · '));
  showToast('🎉 Booking Confirmed!', `${selectedSeats.length} seat(s) reserved. Enjoy the show!`);
}

/* ─── Init ───────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  buildSeats();
  updateSummary();
});
