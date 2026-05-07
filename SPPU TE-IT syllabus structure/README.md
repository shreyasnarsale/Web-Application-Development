# SPPU TE-IT Syllabus Portal (2019 Course)

## Objective
To create a responsive, modern web portal displaying the syllabus structure for the Third Year Information Technology (TE-IT) 2019 Course of Savitribai Phule Pune University (SPPU). This portal aims to present the complex academic curriculum in an easily digestible, highly interactive, and visually appealing format for students.

## Refined Problem Description
Students often find it challenging to navigate through bulky PDF syllabus documents. The refined problem is to build an intuitive, exam-ready web application using HTML, CSS, Bootstrap, and JavaScript that cleanly segregates the Semester V and Semester VI curriculums. The solution must feature a responsive navigation system, dynamic modals for viewing detailed credit structures, and a professional academic aesthetic.

## Key Features
- **Interactive Syllabus Display**: Segregated views for Semester V and Semester VI.
- **Dynamic Modals**: Clickable buttons that toggle a detailed, structured view of the course codes, names, and credits without navigating away from the page.
- **Responsive Navigation**: A sticky navbar with smooth scrolling to sections, optimized for both desktop and mobile devices.
- **Premium UI/UX**: Clean academic theme featuring vibrant blues, hover animations on cards, and modern typography.
- **Image Integration**: Image placeholders ready for actual syllabus snapshots.

## Technology Stack
- **HTML5**: For semantic structuring of the application.
- **CSS3**: For custom styling, animations, and overriding Bootstrap defaults to achieve a premium look.
- **Bootstrap 5 (CDN)**: Utilized for grid layout, responsive design, navbar, and modal components.
- **JavaScript (Vanilla)**: Handling dynamic data injection into modals and smooth scrolling functionality.

## UI/UX Design Description
The application follows a "Clean Academic" theme. The primary color is a trustworthy, vibrant blue (`#0d6efd`) paired with crisp white and subtle grey backgrounds (`#f8f9fa`) to reduce eye strain. Typography utilizes the highly legible Google Font 'Inter'. Information architecture is structured using "Cards" with hover elevation effects to encourage user interaction. Modals are used to prevent overwhelming the user with data upfront, adhering to progressive disclosure principles.

## Folder Structure
```text
SPPU TE-IT syllabus structure/
├── index.html        # Main HTML file containing the structure
├── styles.css        # Custom CSS for theming and animations
├── script.js         # JavaScript for modal logic and scrolling
├── README.md         # Project documentation
└── images/           # Directory for storing syllabus images
    ├── sem5.png      # (User to add) Semester V Syllabus Image
    └── sem6.png      # (User to add) Semester VI Syllabus Image
```

## Screenshots
*(Add screenshots of your project here)*

## Installation Steps
1. **Clone/Download**: Download the project directory to your local machine.
2. **Add Images**: Place your actual syllabus images into the `images/` folder and name them `sem5.png` and `sem6.png` respectively. (High-quality fallback placeholder images are used by default if these are missing).
3. **Open Application**: Simply double-click on `index.html` to open it in your default web browser. No server setup is required.

## Usage Instructions
- **Navigation**: Use the top navigation bar to quickly jump to specific semesters or the contact section.
- **Explore Curriculum**: Click the "View Detailed Syllabus" button on either the Semester V or Semester VI card.
- **View Details**: A modal will appear displaying the course codes, names, credits, and available electives. Click "Close" or outside the modal to dismiss it.

## Author
[Your Name / Placeholder]

## License
This project is licensed under the MIT License - see the LICENSE file for details.
