/**
 * CityRide Car Rentals - Main JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Initialize Offers Modal
    const offersModalElement = document.getElementById('offersModal');
    const offersModal = new bootstrap.Modal(offersModalElement);

    // Initialize Booking Modal
    const bookingModalElement = document.getElementById('bookingModal');
    const bookingModal = new bootstrap.Modal(bookingModalElement);
    const selectedCarNameElement = document.getElementById('selectedCarName');

    // Button Click -> Show Offers/Charges
    const viewOffersBtn = document.getElementById('viewOffersBtn');
    if (viewOffersBtn) {
        viewOffersBtn.addEventListener('click', () => {
            offersModal.show();
        });
    }

    const viewOffersBtnHeader = document.getElementById('viewOffersBtnHeader');
    if (viewOffersBtnHeader) {
        viewOffersBtnHeader.addEventListener('click', () => {
            offersModal.show();
        });
    }

    // Optional Booking Interaction
    const bookButtons = document.querySelectorAll('.book-btn');
    bookButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const carName = this.getAttribute('data-car');
            if (selectedCarNameElement && carName) {
                selectedCarNameElement.textContent = carName;
                bookingModal.show();
            }
        });
    });

    // Smooth Scrolling for Navbar Links
    document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust scroll position for fixed navbar
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                const navbarCollapse = document.getElementById('navbarNav');
                if (navbarCollapse.classList.contains('show')) {
                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                    if (bsCollapse) {
                        bsCollapse.hide();
                    }
                }
            }
        });
    });

    // Active Link Highlighting on Scroll
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            // Adjustment for navbar height
            if (scrollY >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

});
