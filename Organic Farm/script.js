document.addEventListener("DOMContentLoaded", () => {
    // Smooth scrolling for all nav links
    document.querySelectorAll('a.nav-link').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Prevent default behavior if the link points to an anchor on the same page
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                    
                    // Close mobile navbar if it's open
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                            toggle: false
                        });
                        bsCollapse.hide();
                    }
                }
            }
        });
    });

    // Handle "View Offers & Charges" button click to show Modal
    const viewOffersBtn = document.getElementById('viewOffersBtn');
    if (viewOffersBtn) {
        viewOffersBtn.addEventListener('click', () => {
            const offersModalElement = document.getElementById('offersModal');
            if (offersModalElement) {
                // Initialize and show the Bootstrap modal
                const modal = new bootstrap.Modal(offersModalElement);
                modal.show();
            }
        });
    }
});
