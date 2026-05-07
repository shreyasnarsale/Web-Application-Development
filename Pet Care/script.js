// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function () {
    
    // Smooth scrolling for anchor links (e.g., Services link in navbar)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form validation for contact page
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            // Prevent form submission
            event.preventDefault();
            event.stopPropagation();

            // Add Bootstrap validation class
            contactForm.classList.add('was-validated');

            // If form is valid
            if (contactForm.checkValidity()) {
                // In a real application, you would send the data to a server here.
                // For this project, we'll just show an alert and reset.
                
                const name = document.getElementById('name').value;
                
                // Show success message
                alert(`Thank you, ${name}! Your message has been sent successfully. We will get back to you shortly.`);
                
                // Reset form
                contactForm.reset();
                contactForm.classList.remove('was-validated');
            }
        }, false);
    }
});
