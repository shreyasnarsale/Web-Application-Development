document.addEventListener('DOMContentLoaded', () => {
  const currentYear = document.getElementById('currentYear');
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  const toggleButtons = document.querySelectorAll('.js-toggle-panel');

  // Each button controls one landmark panel and updates its label dynamically.
  toggleButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const targetId = button.dataset.target;
      const targetPanel = document.getElementById(targetId);

      if (!targetPanel) {
        return;
      }

      const label = button.dataset.label || 'Content';
      const isHidden = targetPanel.classList.contains('d-none');

      targetPanel.classList.toggle('d-none');
      button.classList.toggle('active', isHidden);
      button.textContent = isHidden ? `Hide ${label}` : `Show ${label}`;
      button.setAttribute('aria-expanded', String(isHidden));
    });
  });

  // Collapse the navbar after a menu item is selected on small screens.
  const navbarElement = document.getElementById('mainNavbar');
  if (navbarElement && window.bootstrap) {
    const navLinks = navbarElement.querySelectorAll('.nav-link');
    const collapse = bootstrap.Collapse.getOrCreateInstance(navbarElement, { toggle: false });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 992) {
          collapse.hide();
        }
      });
    });
  }
});
