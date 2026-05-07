// Add interaction and form validation
document.addEventListener("DOMContentLoaded", () => {
    // Handling the Contact Form Submission
    const contactForm = document.getElementById("contactForm");
    const successMessage = document.getElementById("formSuccessMessage");

    if (contactForm) {
        contactForm.addEventListener("submit", function(event) {
            event.preventDefault(); // Prevent actual form submission to server

            // Basic Form Validation (HTML5 covers most, but let's add custom logic if needed)
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            if (name === "" || email === "" || message === "") {
                alert("Please fill in all fields.");
                return;
            }

            // Simulate form submission
            console.log("Form Submitted", { name, email, message });

            // Display success message
            successMessage.classList.remove("d-none");
            
            // Reset the form
            contactForm.reset();

            // Hide success message after 5 seconds
            setTimeout(() => {
                successMessage.classList.add("d-none");
            }, 5000);
        });
    }

    // Interactive console greeting for developers
    console.log("%cCityCare Emergency Portal Loaded", "color: blue; font-size: 20px; font-weight: bold;");
});
