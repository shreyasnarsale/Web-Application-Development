/* ════════════════════════════════════════════════════
   Cloud Computing Practical – Hello World Flask App
   script.js  –  Micro-interactions & Live Clock
   ════════════════════════════════════════════════════ */

// ─── Navbar: add "scrolled" class on scroll ─────────
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
})();

// ─── Live Clock: update every second ───────────────
// The server passes the initial time; JS keeps it live.
(function initLiveClock() {
  const timeEl = document.getElementById('timeValue');
  if (!timeEl) return;   // only run on pages that have this element

  function updateClock() {
    const now  = new Date();
    let   h    = now.getHours();
    const m    = String(now.getMinutes()).padStart(2, '0');
    const s    = String(now.getSeconds()).padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    timeEl.textContent = `${String(h).padStart(2,'0')}:${m}:${s} ${ampm}`;
  }

  updateClock();
  setInterval(updateClock, 1000);
})();

// ─── Scroll-reveal: fade cards in when visible ─────
(function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.card, .about-card, .step, .datetime-card'
  );
  if (!targets.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity    = '1';
        entry.target.style.transform  = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach(el => {
    el.style.opacity   = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
    observer.observe(el);
  });
})();

// ─── Console greeting ───────────────────────────────
console.log('%c☁️  Cloud Computing Practical', 'color:#60a5fa;font-size:14px;font-weight:700;');
console.log('%cHello World Flask App – running successfully!', 'color:#94a3b8;font-size:12px;');
