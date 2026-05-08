/**
 * QuizCloud — Main JavaScript
 * Handles navbar scroll effects and flash message auto-dismiss
 */

/* ── Navbar scroll shadow ──────────────────── */
window.addEventListener("scroll", () => {
  const nav = document.getElementById("mainNav");
  if (!nav) return;
  if (window.scrollY > 20) {
    nav.style.boxShadow = "0 4px 24px rgba(0,0,0,0.5)";
  } else {
    nav.style.boxShadow = "none";
  }
});

/* ── Auto-dismiss flash alerts after 4s ───── */
document.addEventListener("DOMContentLoaded", () => {
  const alerts = document.querySelectorAll("#flash-container .alert");
  alerts.forEach(alert => {
    setTimeout(() => {
      const bsAlert = bootstrap.Alert.getOrCreateInstance(alert);
      if (bsAlert) bsAlert.close();
    }, 4000);
  });
});
