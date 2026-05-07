# Company Dashboard (Acme Corp)

## 1. Project Title
Company Dashboard - Acme Corp

## 2. Objective
Build a responsive, beginner-friendly corporate dashboard demonstrating UI layout, navigation, search, and common dashboard widgets using HTML, CSS, Bootstrap, and JavaScript. The project serves as a practical example of frontend web development.

## 3. Refined Problem Description
Create a minimalist, fully responsive company dashboard focusing on clean SaaS-style UI principles. It includes a Navbar with a functional Search box, and comprehensive dashboard sections such as KPI stats (in Indian Rupees ₹), an Active Projects data table, and Recent Activities. The UI must be highly professional, utilizing whitespace and soft shadows, making it suitable for practical exam submissions while emphasizing modern aesthetics.

## 4. Key Features
- **Dashboard Widgets:** KPI stats (Revenue, Growth, Projects, Clients), task progress bars, and recent activities.
- **Analytics:** Visual representation of project statuses and progress.
- **Navigation:** Sticky navbar with responsive toggle and sidebar for mobile. Multi-page routing.
- **Search:** Functional, real-time client-side search filtering employees and activities.
- **Interactivity:** Hover effects, quick action buttons, and notification toggle.

## 5. Technology Stack
- **HTML5:** Semantic structure and content layout.
- **CSS3:** Custom styles, CSS variables, and modern visual enhancements (gradients, shadows).
- **Bootstrap 5:** Responsive grid layout and pre-built utility classes (via CDN).
- **JavaScript (Vanilla):** DOM manipulation, search functionality, and event handling.

## 6. UI/UX Design Description
The design follows a minimalist SaaS dashboard layout. It features a sleek top navigation bar for global actions and search, a clean left sidebar containing navigation links, and a main content area with cards arranged in a CSS grid. The use of generous whitespace, extremely soft shadows (`rgba(0,0,0,0.05)`), pure white surfaces, and an Indigo accent color ensures the experience is premium, professional, and reduces cognitive load. All financial data is displayed in Indian Rupees (₹).

## 7. Folder Structure
```text
company dashboard/
│
├── html/
│   ├── index.html       # Main Dashboard view
│   ├── profile.html     # User Profile view
│   ├── employees.html   # Employees directory view
│   ├── projects.html    # Projects kanban/table view
│   ├── reports.html     # Analytics and reports view
│   └── settings.html    # Account settings view
│
├── styles.css           # Custom CSS for premium styling
├── script.js            # JavaScript for search and interactivity
└── README.md            # This combined project report and documentation
```

## 8. Full Working Code
The complete, well-commented code is provided in the repository HTML files, `styles.css`, and `script.js`.

## 9. Dashboard Sections
The application includes the following structured sections:
- **Company Stats:** Features KPI cards for Total Revenue (in ₹), Active Projects, Total Employees, and Monthly Expenses (in ₹), complete with trend indicators.
- **Active Projects:** A clean data table showing project name, client, budget (in ₹), and a status badge.
- **Recent Activities / Meetings:** Lists chronologically ordered events and upcoming meetings with appropriate icons and timestamps.
- **Profile Detail:** A dedicated page for user profile viewing and management.

## 10. Navbar Features
- **Brand:** Company logo/name (Acme Corp).
- **Menu Items:** Dashboard, Employees, Projects, Reports, Settings, and Logout. All buttons are fully clickable and redirect to their respective pages.
- **Search Box:** Functional search input using JavaScript to filter dashboard items.
- **Notifications:** Bell icon with a dynamic notification badge.

## 11. Design Elements Added
- **Cards:** Used extensively for grouping section content with subtle shadows and border-radius.
- **Responsive Layout:** Powered by Bootstrap's grid system (`row`, `col-12`, `col-lg-3`, etc.) ensuring compatibility across mobile, tablet, and desktop.
- **Icons:** Integrated Bootstrap Icons for visual cues throughout the interface.
- **Hover Effects:** Smooth transitions and shadow enhancements applied to cards and buttons.

## 12. Output Description
Upon loading the dashboard, the user is presented with a high-level overview of company operations. 
- **Interaction:** The user can interact with the search box to immediately filter list items (like recent activities or employees) matching the query. 
- **Responsiveness:** Resizing the window or viewing on mobile collapses the sidebar, which can then be toggled via a "Toggle Sidebar" button. 
- **Actions:** Buttons like "Add Task", the notification bell, and navigation links provide interactive feedback and page redirection to demonstrate full functionality.

## 13. Future Enhancements
- Replace alerts with interactive modal forms for data entry (e.g., adding tasks/employees).
- Connect to a backend API (Node.js/Express) to load dynamic, real-time data instead of static content.
- Integrate charting libraries like Chart.js for data visualization of revenue and KPIs.
- Implement user authentication and role-based access control.

## 14. Conclusion
The Company Dashboard project successfully delivers a professional, fully responsive frontend web application. It integrates modern web design principles with functional JavaScript to provide an interactive and visually appealing user experience, meeting all requirements for a practical web development examination or project.

---

## Installation & Usage Steps

1. Clone or download the project files to your machine.
2. Open `index.html` in a modern web browser (no server required for this static demo).
3. Use the search box in the navbar to filter projects and activities by typing keywords.
4. Click on the sidebar navigation links to move between the different sections of the dashboard.
5. Click your Profile Avatar to view the detailed Profile page.

## Screenshots

*(Add screenshots here after running the project, e.g., `screenshots/desktop.png`, `screenshots/mobile.png`)*

## Author
[Your Name / Author Placeholder]

## License
MIT License
