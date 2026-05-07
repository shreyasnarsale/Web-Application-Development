// Syllabus Data
const syllabusData = {
    sem5: {
        title: "Semester V Curriculum",
        courses: [
            { code: "314441", name: "Theory of Computation", credits: "03" },
            { code: "314442", name: "Operating Systems", credits: "03" },
            { code: "314443", name: "Machine Learning", credits: "03" },
            { code: "314444", name: "Human Computer Interaction", credits: "03" },
            { code: "314445", name: "Elective-I", credits: "03" },
            { code: "314446", name: "Operating Systems Lab", credits: "02" },
            { code: "314447", name: "Machine Learning Lab", credits: "02" },
            { code: "314448", name: "Laboratory Practice-I", credits: "02" },
            { code: "314449", name: "Seminar", credits: "01" },
            { code: "314450", name: "Audit Course 5", credits: "NC" }
        ],
        electives: [
            "314445A - Design and Analysis of Algorithms",
            "314445B - Advanced Database Management System",
            "314445C - Design Thinking",
            "314445D - Internet of Things"
        ]
    },
    sem6: {
        title: "Semester VI Curriculum",
        courses: [
            { code: "314451", name: "Computer Networks & Security", credits: "03" },
            { code: "314452", name: "Data Science and Big Data Analytics", credits: "03" },
            { code: "314453", name: "Web Application Development", credits: "03" },
            { code: "314454", name: "Elective-II", credits: "03" },
            { code: "314455", name: "Internship", credits: "04" },
            { code: "314456", name: "Computer Networks & Security Lab", credits: "02" },
            { code: "314457", name: "DS & BDA Lab", credits: "01" },
            { code: "314458", name: "Laboratory Practice-II", credits: "02" },
            { code: "314459", name: "Audit Course 6", credits: "NC" }
        ],
        electives: [
            "314454A - Artificial Intelligence",
            "314454B - Cyber Security",
            "314454C - Cloud Computing",
            "314454D - Software Modeling and Design"
        ]
    }
};

// Function to populate and show modal
function showSyllabus(semester) {
    const data = syllabusData[semester];
    const modalContent = document.getElementById('modalContent');
    const modalTitle = document.getElementById('syllabusModalLabel');

    modalTitle.textContent = data.title;

    let html = `
        <div class="table-responsive bg-white rounded shadow-sm mb-4">
            <table class="table table-bordered table-hover mb-0 align-middle">
                <thead class="table-primary text-center">
                    <tr>
                        <th scope="col" width="15%">Course Code</th>
                        <th scope="col" width="70%" class="text-start">Course Name</th>
                        <th scope="col" width="15%">Credits</th>
                    </tr>
                </thead>
                <tbody>
    `;

    data.courses.forEach(course => {
        html += `
            <tr>
                <td class="text-center fw-bold text-muted">${course.code}</td>
                <td class="text-start fw-semibold">${course.name}</td>
                <td class="text-center"><span class="badge bg-secondary rounded-pill px-3 py-2">${course.credits}</span></td>
            </tr>
        `;
    });

    html += `
                </tbody>
            </table>
        </div>
        <div class="card border-0 shadow-sm mt-4">
            <div class="card-header bg-white border-bottom-0 pt-4 pb-0">
                <h5 class="fw-bold text-primary mb-0"><i class="bi bi-list-stars me-2"></i>Elective Options</h5>
            </div>
            <div class="card-body">
                <ul class="list-group list-group-flush">
    `;

    data.electives.forEach(elective => {
        html += `<li class="list-group-item bg-transparent border-0 py-2"><i class="bi bi-check-circle-fill text-success me-2"></i> ${elective}</li>`;
    });

    html += `
                </ul>
            </div>
        </div>
    `;

    modalContent.innerHTML = html;

    // Show the modal
    const syllabusModal = new bootstrap.Modal(document.getElementById('syllabusModal'));
    syllabusModal.show();
}

// Smooth scrolling for navigation links
document.querySelectorAll('a.nav-link[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('a.nav-link').forEach(link => link.classList.remove('active'));
        // Add active class to clicked link
        this.classList.add('active');

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            // Adjust offset for fixed navbar
            const headerOffset = 70;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
  
            window.scrollTo({
                 top: offsetPosition,
                 behavior: "smooth"
            });
            
            // Close mobile menu if open
            const navbarToggler = document.querySelector('.navbar-toggler');
            const navbarCollapse = document.querySelector('.navbar-collapse');
            if (window.getComputedStyle(navbarToggler).display !== 'none' && navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        }
    });
});
