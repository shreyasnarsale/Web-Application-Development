// Smooth scrolling for navigation links
document.querySelectorAll('a.nav-link').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        if (this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 70, // Adjust for fixed navbar
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.nav-link');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Function to display achievements
function showAchievements(playerName, achievements) {
    if (typeof Swal !== 'undefined') {
        Swal.fire({
            title: `<span style="color: #0e341c">${playerName}</span>`,
            html: `<strong>Key Achievements:</strong><br><br>${achievements.replace(/\n/g, '<br><br>')}`,
            icon: 'info',
            iconColor: '#28a745',
            confirmButtonColor: '#28a745',
            confirmButtonText: 'Awesome!'
        });
    } else {
        alert(`${playerName} Achievements:\n\n${achievements}`);
    }
}
