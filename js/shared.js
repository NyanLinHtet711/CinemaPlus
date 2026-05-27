/* ============================================================
   MEGACINEMA — Shared Utilities (used by every page)
   ============================================================ */

/* ─── Resolve correct root path ──────────────────────────── */
// Pages in /pages/ need "../" prefix; root index.html needs "./"
const isSubpage = window.location.pathname.includes('/pages/');
const ROOT      = isSubpage ? '../' : './';

/* ─── Navbar scroll effect ───────────────────────────────── */
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── Toast Notification ─────────────────────────────────── */
function showToast(title, msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  document.getElementById('toast-title').textContent = title;
  document.getElementById('toast-msg').textContent   = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}

/* ─── E-Ticket Modal ─────────────────────────────────────── */
function openTicket(movie, seats) {
  const el = document.getElementById('ticket-movie-name');
  const se = document.getElementById('ticket-seats');
  if (el) el.textContent = movie;
  if (se) se.textContent = seats || '—';
  buildQR();
  document.getElementById('ticketModal').classList.add('open');
}

function closeTicket() {
  document.getElementById('ticketModal').classList.remove('open');
}

function buildQR() {
  const box = document.getElementById('qrBox');
  if (!box) return;
  box.innerHTML = '';
  const pattern = [
    1,1,1,0,1,1,1, 1,0,1,0,1,0,1,
    1,0,1,0,0,0,1, 1,1,0,0,1,1,1,
    1,0,1,0,0,0,1, 0,1,1,0,0,0,0, 1
  ];
  pattern.forEach(bit => {
    const cell = document.createElement('div');
    cell.className = bit ? 'qr-cell' : 'qr-cell qr-empty';
    box.appendChild(cell);
  });
}

/* ─── Carousel Scroll ────────────────────────────────────── */
function scrollCarousel(id, dir) {
  const el = document.getElementById(id);
  if (el) el.scrollBy({ left: dir * 220, behavior: 'smooth' });
}

/* ─── Render Navbar ──────────────────────────────────────── */
function renderNavbar(activePage) {
  const pages = [
    { label: 'Home',         href: `${ROOT}index.html`,          key: 'home' },
    { label: 'Movies',       href: `${ROOT}pages/movies.html`,   key: 'movies' },
    { label: 'Book Tickets', href: `${ROOT}pages/booking.html`,  key: 'booking' },
    { label: 'Cinemas',      href: `${ROOT}pages/locations.html`,key: 'locations' },
    { label: 'My Account',   href: `${ROOT}pages/dashboard.html`,key: 'dashboard' },
    { label: 'Admin',        href: `${ROOT}pages/admin.html`,    key: 'admin' },
  ];

  const links = pages.map(p =>
    `<li><a href="${p.href}" class="${p.key === activePage ? 'active' : ''}">${p.label}</a></li>`
  ).join('');

  return `
    <nav class="navbar" id="navbar">
      <div class="nav-inner">
        <a href="${ROOT}index.html" class="logo">MEGA<span>C</span><em>INEMA</em></a>
        <ul class="nav-links">${links}</ul>
        <div class="nav-search">
          <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input type="text" placeholder="Search movies, cinemas…">
        </div>
        <div class="nav-actions">
          <a href="${ROOT}pages/dashboard.html" class="btn btn-outline nav-btn">Sign In</a>
          <a href="${ROOT}pages/booking.html"   class="btn btn-primary nav-btn">Book Now</a>
        </div>
      </div>
    </nav>`;
}

/* ─── Render Footer ──────────────────────────────────────── */
function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${ROOT}index.html" class="logo">MEGA<span>C</span><em>INEMA</em></a>
            <p class="footer-desc">Thailand's premier cinema experience. From IMAX to 4DX, VIP recliners to Dolby Atmos — we redefine how you watch movies.</p>
            <div class="social-links">
              <div class="social-btn">𝕏</div>
              <div class="social-btn">f</div>
              <div class="social-btn">📸</div>
              <div class="social-btn">▶</div>
            </div>
          </div>
          <div class="footer-col">
            <h4>MOVIES</h4>
            <ul class="footer-links">
              <li><a href="${ROOT}pages/movies.html">Now Showing</a></li>
              <li><a href="${ROOT}pages/movies.html">Coming Soon</a></li>
              <li><a href="${ROOT}pages/movies.html">All Movies</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>DISCOVER</h4>
            <ul class="footer-links">
              <li><a href="${ROOT}pages/locations.html">Cinema Locations</a></li>
              <li><a href="${ROOT}pages/dashboard.html">MegaPoints</a></li>
              <li><a href="#">Gift Cards</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>DOWNLOAD APP</h4>
            <div class="app-downloads">
              <div class="app-btn"><div class="app-icon">🍎</div><div><div class="app-sub">Download on the</div><div class="app-name">App Store</div></div></div>
              <div class="app-btn"><div class="app-icon">🤖</div><div><div class="app-sub">Get it on</div><div class="app-name">Google Play</div></div></div>
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© 2026 MegaCinema Co., Ltd. All rights reserved.</span>
          <div class="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Use</a>
            <a href="#">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>`;
}

/* ─── Render Global UI (toast + ticket modal + float btn) ── */
function renderGlobalUI() {
  return `
    <div class="toast" id="toast">
      <div class="toast-title" id="toast-title">Welcome!</div>
      <div class="toast-msg"   id="toast-msg">Enjoy MegaCinema.</div>
      <div class="toast-accent"></div>
    </div>

    <a href="${ROOT}pages/booking.html" class="float-book">🎟️ Book Now</a>

    <div class="ticket-modal" id="ticketModal">
      <div class="ticket-card">
        <button class="close-ticket" onclick="closeTicket()">✕</button>
        <div class="ticket-header">
          <div class="ticket-logo">MEGACINEMA</div>
          <div class="ticket-type">E-Ticket · Digital Pass</div>
        </div>
        <div class="ticket-body">
          <div class="ticket-movie" id="ticket-movie-name">—</div>
          <div class="ticket-info-grid">
            <div><div class="ticket-info-label">Cinema</div><div class="ticket-info-value">MegaCinema Central</div></div>
            <div><div class="ticket-info-label">Hall</div><div class="ticket-info-value">IMAX Screen 1</div></div>
            <div><div class="ticket-info-label">Date</div><div class="ticket-info-value">May 26, 2026</div></div>
            <div><div class="ticket-info-label">Time</div><div class="ticket-info-value">19:30</div></div>
          </div>
          <div class="ticket-seats">
            <div class="ticket-seats-label">Seats</div>
            <div class="ticket-seats-val" id="ticket-seats">—</div>
          </div>
          <hr class="ticket-divider">
          <div class="ticket-qr">
            <div class="qr-box" id="qrBox"></div>
            <div class="qr-hint">Scan at entrance · Booking #MC2026884</div>
          </div>
        </div>
      </div>
    </div>`;
}

/* ─── Inject on DOMContentLoaded ─────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  const activePage = document.body.dataset.page || '';

  const navEl    = document.getElementById('nav-placeholder');
  const footerEl = document.getElementById('footer-placeholder');
  const uiEl     = document.getElementById('global-ui-placeholder');

  if (navEl)    navEl.innerHTML    = renderNavbar(activePage);
  if (footerEl) footerEl.innerHTML = renderFooter();
  if (uiEl)     uiEl.innerHTML     = renderGlobalUI();

  // Page entrance animation
  const main = document.querySelector('main');
  if (main) main.classList.add('page-enter');
});
