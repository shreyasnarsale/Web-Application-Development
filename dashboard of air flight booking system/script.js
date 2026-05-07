// Sample dashboard interactions for flight search and booking summary.

const navbarSearch = document.getElementById("navbarSearch");
const fromInput = document.getElementById("fromInput");
const toInput = document.getElementById("toInput");
const dateInput = document.getElementById("dateInput");
const panelSearchBtn = document.getElementById("panelSearchBtn");
const searchBtn = document.getElementById("searchBtn");
const resetBtn = document.getElementById("resetBtn");
const flightTableBody = document.getElementById("flightTableBody");
const bookingSummary = document.getElementById("bookingSummary");
const noResults = document.getElementById("noResults");

const getRows = () => Array.from(flightTableBody.querySelectorAll("tr"));

function normalize(value) {
  return value.trim().toLowerCase();
}

function applyFilters() {
  const fromValue = normalize(fromInput.value);
  const toValue = normalize(toInput.value);
  const navValue = normalize(navbarSearch.value);
  const dateValue = dateInput.value;

  let visibleCount = 0;

  getRows().forEach((row) => {
    const flight = JSON.parse(row.dataset.flight);
    const combinedText = normalize(`${flight.airline} ${flight.from} ${flight.to} ${flight.time} ${flight.duration} ${flight.price}`);
    const matchesFrom = !fromValue || normalize(flight.from).includes(fromValue);
    const matchesTo = !toValue || normalize(flight.to).includes(toValue);
    const matchesNav = !navValue || combinedText.includes(navValue);
    const matchesDate = !dateValue || flight.date === dateValue;

    const isVisible = matchesFrom && matchesTo && matchesNav && matchesDate;
    row.classList.toggle("d-none", !isVisible);

    if (isVisible) {
      visibleCount += 1;
    }
  });

  noResults.classList.toggle("d-none", visibleCount !== 0);
}

function renderBookingSummary(flight) {
  bookingSummary.innerHTML = `
    <h3>${flight.airline}</h3>
    <div class="detail-row"><span>Route</span><strong>${flight.from} → ${flight.to}</strong></div>
    <div class="detail-row"><span>Departure</span><strong>${flight.time}</strong></div>
    <div class="detail-row"><span>Duration</span><strong>${flight.duration}</strong></div>
    <div class="detail-row"><span>Fare</span><strong>${flight.price}</strong></div>
    <div class="detail-row"><span>Travel Date</span><strong>${flight.date}</strong></div>
    <button class="btn btn-warning w-100 mt-2">Proceed to Book</button>
  `;
}

flightTableBody.addEventListener("click", (event) => {
  const button = event.target.closest(".book-btn");
  if (!button) {
    return;
  }

  const row = button.closest("tr");
  const flight = JSON.parse(row.dataset.flight);
  renderBookingSummary(flight);
});

panelSearchBtn.addEventListener("click", applyFilters);
searchBtn.addEventListener("click", applyFilters);
navbarSearch.addEventListener("input", applyFilters);
fromInput.addEventListener("input", applyFilters);
toInput.addEventListener("input", applyFilters);
dateInput.addEventListener("change", applyFilters);

resetBtn.addEventListener("click", () => {
  navbarSearch.value = "";
  fromInput.value = "";
  toInput.value = "";
  dateInput.value = "";
  getRows().forEach((row) => row.classList.remove("d-none"));
  noResults.classList.add("d-none");
  bookingSummary.innerHTML = `
    <p class="text-white-50 mb-2">No flight selected yet.</p>
    <p class="text-white-50 small mb-0">Click a <strong>Book Now</strong> button to view flight details here.</p>
  `;
});

// Initial filter run so the UI is ready if any default values are added later.
applyFilters();