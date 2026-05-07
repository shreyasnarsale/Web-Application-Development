# CityRide Car Rentals 🚗

## 1. Project Title
**CityRide Car Rentals** – Premium Car Rental and Booking Services in the City.

## 2. Objective
To design and develop a responsive, modern, and user-friendly web application for car rental services. The project aims to provide customers with an intuitive platform to browse available cars, view pricing, explore special offers, and initiate booking requests seamlessly.

## 3. Refined Problem Description
Traditional car rental services often lack a centralized, easy-to-use digital presence where customers can view the fleet, compare charges, and quickly check for discounts. **CityRide Car Rentals** solves this by providing a unified, aesthetic, and responsive interface where users can easily view categorized vehicles (SUVs, Sedans, Hatchbacks, Luxury cars), transparent pricing, and weekend offers, with a direct call-to-action for booking—accessible from both desktop and mobile devices.

## 4. Key Features
- **Interactive Car Listing:** Beautifully designed card layout displaying car image, name, specifications (seats, luggage, transmission), and daily pricing.
- **Booking UI:** Intuitive "Book" buttons that trigger an interactive confirmation modal, providing immediate feedback to the user.
- **Offers Display:** A dedicated "View Offers & Charges" button that opens a clean modal detailing weekend promos and standard fare rates without navigating away from the page.
- **Responsive Design:** Fully fluid layout built with Bootstrap 5, adapting seamlessly to smartphones, tablets, and desktop screens.
- **Modern Animations:** CSS-driven hover zoom effects for car images and subtle fade-in animations on load for a premium feel.

## 5. Technology Stack
- **HTML5:** For semantic content structure.
- **CSS3:** For custom styling, variables, hover effects, and animations.
- **Bootstrap 5 (CDN):** For the responsive grid system, modern UI components (Modals, Cards, Navbar), and utilities.
- **JavaScript (ES6):** For DOM manipulation, modal handling, smooth scrolling, and scroll-spy functionality.
- **Bootstrap Icons:** For scalable vector icons throughout the interface.

## 6. UI/UX Design Description
The project utilizes a **Modern Automotive Theme** featuring:
- **Color Palette:** Deep blacks and greys (`#121212`, `#1a1a1a`) paired with a vibrant primary blue (`#0d6efd`) for high contrast and a premium SaaS-like aesthetic.
- **Typography:** The *Inter* font family is used to ensure high readability and a clean, contemporary look.
- **Visuals:** High-quality imagery with subtle CSS overlays, rounded corners, and soft shadows to give depth to the cards and modals.
- **Micro-interactions:** Buttons scale slightly and images zoom on hover to make the interface feel alive and responsive.

## 7. Folder Structure
```text
CityRide-Car-Rentals/
│
├── index.html        # Main HTML file containing structure and content
├── styles.css        # Custom CSS for styling, animations, and themes
├── script.js         # JavaScript file for interactions and modals
├── images/           # Directory for local image assets (if any)
└── README.md         # Project documentation
```

## 8. Installation Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/CityRide-Car-Rentals.git
   ```
2. **Navigate to the project directory:**
   ```bash
   cd CityRide-Car-Rentals
   ```
3. **No server setup required:** Since this is a static frontend project, no backend dependencies or package installations are needed.

## 9. Usage Instructions
1. Open the project folder.
2. Double-click the `index.html` file to open it in your preferred modern web browser (Google Chrome, Mozilla Firefox, Safari, Edge).
3. Scroll through the page to view the fleet.
4. Click the **View Offers & Charges** button to see current deals in a modal.
5. Click any **Book** button on a car card to simulate a booking confirmation.

## 10. Screenshots
> **Note:** Replace the placeholders below with actual screenshots of your project.

![Hero Section](placeholder-hero.png)
*Figure 1: Responsive Hero Banner with dynamic CTA buttons.*

![Cars Grid](placeholder-cars.png)
*Figure 2: Car listing section displaying various categories and prices.*

![Offers Modal](placeholder-offers.png)
*Figure 3: Interactive Offers Modal showing base charges and discounts.*

## 11. Output Description
When launched, the webpage presents a striking, full-height dark-themed hero banner welcoming the user. The sticky navigation bar dynamically highlights the active section as the user scrolls. Below the banner, the "Our Fleet" section cleanly displays 4 distinct vehicle classes (SUV, Sedan, Hatchback, Luxury) using Bootstrap cards. The interactive buttons trigger clean, centered Bootstrap Modals for both offers viewing and booking initiation, providing a polished and complete front-end user journey without page reloads.

## 12. Future Enhancements
- **Backend Integration:** Connect the booking system to a Node.js/Express backend to store reservations in a database (e.g., MongoDB).
- **Date Picker:** Add a calendar module in the booking modal to select pickup and drop-off dates.
- **User Authentication:** Allow users to create accounts, log in, and track their booking history.
- **Payment Gateway:** Integrate a mockup payment gateway (like Stripe) to complete the transaction flow.

## 13. Conclusion
The **CityRide Car Rentals** project successfully demonstrates the creation of a responsive, aesthetically pleasing, and highly interactive frontend application. By combining raw HTML/CSS/JS with the rapid prototyping power of Bootstrap 5, it effectively solves the core requirements of a modern car rental portal, rendering it practical, professional, and exam-ready.

---

### Author
**[Your Name / Student ID]**
*Web Application Development (WAD) Project*

### License
This project is licensed under the **MIT License**. See the LICENSE file for details.
