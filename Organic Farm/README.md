# GreenHarvest Organic Farm

A responsive and visually appealing web application for "GreenHarvest Organic Farm," built as part of a Web Application Development (WAD) project. The interface features a nature-inspired aesthetic, showcasing the farm's produce and special subscription offers.

## Objective

To develop a professional-grade, mobile-responsive single-page website that effectively displays organic farming products, presents offers dynamically, and provides an intuitive user experience using HTML, CSS, Bootstrap, and JavaScript.

## Refined Problem Description

Organic farms need an accessible digital platform to connect directly with consumers. This project addresses that need by creating a user-friendly landing page that categorizes produce (Fruits, Vegetables, Dairy, and Organic Pantry) and allows users to easily view weekly subscription offers and pricing through interactive elements.

## Key Features

- **Responsive Navigation**: A sticky top navigation bar that collapses gracefully on mobile devices.
- **Dynamic Content Display**: A grid-based layout presenting the farm's 4 main product categories.
- **Interactive UI**: A clickable "View Offers & Charges" button that triggers a clean Bootstrap modal.
- **Nature-Themed Aesthetics**: Custom CSS styling with earthy greens, smooth gradients, and subtle hover animations for a premium feel.
- **Smooth Scrolling**: Enhanced user experience when navigating via the navbar links.

## Technology Stack

- **HTML5**: For semantic structure.
- **CSS3**: For custom styling, animations (fade-in, slide-up), and the nature theme.
- **Bootstrap 5**: For rapid responsive layout, grid system, navbar, cards, and modal components.
- **JavaScript (ES6)**: For DOM manipulation, smooth scrolling logic, and modal instantiation.

## UI/UX Design Description

The design philosophy revolves around a "Natural & Fresh" aesthetic. The primary color palette utilizes earthy greens (`#198754`, `#20c997`) paired with clean whites and muted text to maintain readability. The hero section features a dark overlay on a farm background image to ensure text legibility. Micro-animations (like hover zooms on product cards) make the interface feel dynamic and alive.

## Folder Structure

```
Organic Farm/
├── images/
│   ├── farm.png
│   ├── fruits.png
│   └── vegetables.png
├── index.html
├── script.js
├── styles.css
└── README.md
```

## Installation Steps

1. Clone or download this repository to your local machine.
2. Ensure all files (`index.html`, `styles.css`, `script.js`) and the `images` folder are in the same root directory.
3. No server or build tools are required as this uses a CDN for Bootstrap.

## Usage Instructions

1. Open the `index.html` file in any modern web browser (Chrome, Firefox, Edge, Safari).
2. Scroll through the page or use the Navbar links to navigate to different sections.
3. Hover over the product cards to see the zoom animation.
4. Click the "View Offers & Charges" button in the Offers section to open the pricing modal.

## Output Description

Upon opening the application, the user is greeted by a large Hero section with a welcoming message. Below that, a 4-column grid (on desktop) displays the products. A distinct "Offers" section prompts the user to view weekly pricing, which opens an overlay modal showing the costs for vegetable boxes, fruit baskets, and family combos. The footer provides standard contact information.

## Future Enhancements

- **E-commerce Integration**: Add a functional shopping cart and checkout process.
- **Dynamic Data**: Fetch product and offer data from a backend REST API or JSON file instead of hardcoding it.
- **User Authentication**: Allow users to create accounts to manage their weekly subscriptions.

## Screenshots

> *Add your screenshots here by saving images into the folder and referencing them using `![alt text](path/to/image.png)`.*

## Conclusion

This project successfully demonstrates the use of core web technologies to build a responsive, interactive, and aesthetically pleasing front-end interface, making it practical and exam-ready for the Web Application Development course.

---
**Author**: Shreyas
**License**: MIT
