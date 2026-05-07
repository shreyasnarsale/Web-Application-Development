# College Portal Dashboard

## Project Title
College Portal Dashboard

## Objective
Build a responsive, beginner-friendly web dashboard for college students that displays profile, announcements, attendance, marks, timetable, and quick links with a Navbar and Search Box.

## Refined Problem Description
Students and staff need a single-page dashboard to quickly view important student-related information — profile, notices, attendance summary, recent marks, timetable, and links to frequently used services. The UI must be responsive, modern, and easy to navigate for practical exam submission.

## Key Features
- Student Profile card (photo, name, course, roll)
- Announcements / Notices section (collapsible)
- Attendance summary with progress bar
- Marks / Results table
- Timetable snippet
- Quick Links (Assignments, Fees, Library, Support)
- Navbar with logo, menu items and search bar
- Page-level Search Box to filter dashboard content
- Responsive grid layout using Bootstrap
- Icons and hover effects for polished UI

## Technology Stack
- HTML5
- CSS3 (custom styles)
- Bootstrap 5 (CDN)
- JavaScript (vanilla)
- Bootstrap Icons (CDN)

## UI/UX Design Description
The dashboard uses a clean, card-based layout with Bootstrap's responsive grid. Cards provide clear visual separation of concerns and are slightly elevated with shadows and hover lift. The Navbar remains sticky for easy navigation. The search box filters visible cards and list items to help users quickly locate information.

## Folder Structure
```
dashboard of college portal/
├─ index.html
├─ styles.css
├─ script.js
└─ README.md
```

## Full Working Code
Open `index.html` in a browser. The project uses CDN links for Bootstrap and Bootstrap Icons, so no build steps are required.

## Dashboard Sections
- Student Profile — top-left card
- Announcements / Notices — collapsible list
- Attendance Summary — progress bar with percentage
- Marks / Results — small table of subjects and marks
- Timetable — short list of upcoming classes
- Quick Links — buttons to important services

## Navbar
Includes college logo/name, menu items: Dashboard, Profile, Courses, Logout and a search bar (top-right). A separate page-level search box is provided for dashboard filtering.

## Design & Interaction Notes
- Cards for each section with subtle hover effect
- Responsive grid uses Bootstrap columns (mobile-first)
- Icons provided by Bootstrap Icons for clarity
- Basic JS search filters both cards and list items

## Output Description
The dashboard is a single-page UI that displays student details and academic info. The user can use the search bar to filter content; quick links simulate navigation via alerts. The layout adapts across mobile and desktop.

## Future Enhancements
- Connect to backend API for real student data and auth
- Add profile editing, file uploads, and secure login
- Real navigation pages for Quick Links
- Notifications & permission-based views for staff/students
- Charts for analytics (attendance trends, grade history)

## Conclusion
This project is a practical, exam-ready starter dashboard demonstrating responsive design, Bootstrap usage, and beginner-friendly JavaScript interactions. It is intentionally modular so students can extend it with server-side data and authentication.

## Installation Steps
1. Clone or download the project folder
2. Open `index.html` in any modern browser (no server required)

## Usage Instructions
1. Use the top Navbar or page search to find items on the dashboard.
2. Click the Quick Links to see demo alerts (replace with real pages as needed).
3. Toggle announcements using the 'Toggle' button in the card header.

## Screenshots
Add your screenshots here (place images in a `screenshots/` folder and reference them):
![Screenshot placeholder](screenshots/placeholder.png)

## Author
Shreyas Narsale

## License
MIT License — see LICENSE for details.
