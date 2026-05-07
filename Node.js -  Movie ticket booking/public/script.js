document.addEventListener('DOMContentLoaded', () => {
    // State
    let selectedMovie = '';
    let selectedSeats = [];
    const ticketPrice = 250;

    // Sections
    const homeSection = document.getElementById('home-section');
    const seatSelectionSection = document.getElementById('seat-selection-section');
    const paymentSection = document.getElementById('payment-section');
    const ticketSection = document.getElementById('ticket-section');

    // UI Elements
    const bookButtons = document.querySelectorAll('.book-btn');
    const seatsGrid = document.getElementById('seats-grid');
    const selectedMovieTitle = document.getElementById('selected-movie-title');
    const summaryMovie = document.getElementById('summary-movie');
    const summarySeats = document.getElementById('summary-seats');
    const summaryTotal = document.getElementById('summary-total');
    const proceedToPayBtn = document.getElementById('proceed-to-pay-btn');
    const paymentTotal = document.getElementById('payment-total');
    const paymentForm = document.getElementById('payment-form');
    
    // Ticket UI
    const ticketMovieTitle = document.getElementById('ticket-movie-title');
    const ticketSeats = document.getElementById('ticket-seats');
    const ticketId = document.getElementById('ticket-id');

    // Navigation Buttons
    const backToHomeBtns = document.querySelectorAll('.back-to-home-btn');
    const backToSeatsBtn = document.querySelector('.back-to-seats-btn');

    // Navigation function
    function showSection(section) {
        [homeSection, seatSelectionSection, paymentSection, ticketSection].forEach(sec => {
            if(sec) sec.classList.add('d-none');
        });
        if(section) section.classList.remove('d-none');
        window.scrollTo(0, 0);
    }

    // Initialize Seats
    function initSeats() {
        seatsGrid.innerHTML = '';
        selectedSeats = [];
        updateSummary();
        
        const rows = ['A', 'B', 'C', 'D', 'E'];
        const cols = 8;

        rows.forEach(row => {
            const rowDiv = document.createElement('div');
            rowDiv.classList.add('seats-row', 'mb-2');
            
            for(let i = 1; i <= cols; i++) {
                const seatDiv = document.createElement('div');
                seatDiv.classList.add('seat');
                seatDiv.dataset.seatId = `${row}${i}`;
                
                // Add some space in the middle for an aisle
                if (i === 4) {
                    seatDiv.style.marginRight = '20px';
                }

                // Randomly occupy some seats
                if (Math.random() < 0.3) {
                    seatDiv.classList.add('occupied');
                } else {
                    seatDiv.classList.add('available');
                    seatDiv.addEventListener('click', toggleSeat);
                }
                
                rowDiv.appendChild(seatDiv);
            }
            seatsGrid.appendChild(rowDiv);
        });
    }

    // Toggle Seat Selection
    function toggleSeat(e) {
        const seat = e.target;
        const seatId = seat.dataset.seatId;

        if (seat.classList.contains('selected')) {
            seat.classList.remove('selected');
            selectedSeats = selectedSeats.filter(id => id !== seatId);
        } else {
            seat.classList.add('selected');
            selectedSeats.push(seatId);
        }
        
        updateSummary();
    }

    // Update Summary
    function updateSummary() {
        if (selectedSeats.length > 0) {
            summarySeats.textContent = selectedSeats.join(', ');
            proceedToPayBtn.disabled = false;
        } else {
            summarySeats.textContent = 'None selected';
            proceedToPayBtn.disabled = true;
        }
        
        const total = selectedSeats.length * ticketPrice;
        summaryTotal.textContent = total;
        paymentTotal.textContent = total;
    }

    // Event Listeners for Booking
    bookButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            selectedMovie = e.target.getAttribute('data-movie');
            selectedMovieTitle.textContent = selectedMovie;
            summaryMovie.textContent = selectedMovie;
            initSeats();
            showSection(seatSelectionSection);
        });
    });

    // Event Listener for Proceed to Pay
    if (proceedToPayBtn) {
        proceedToPayBtn.addEventListener('click', () => {
            showSection(paymentSection);
        });
    }

    // Event Listener for Payment Submission
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Populate Ticket
            ticketMovieTitle.textContent = selectedMovie;
            ticketSeats.textContent = selectedSeats.join(', ');
            ticketId.textContent = 'CINE-' + Math.floor(10000000 + Math.random() * 90000000);
            
            showSection(ticketSection);
        });
    }

    // Event Listeners for Back Navigation
    backToHomeBtns.forEach(btn => {
        btn.addEventListener('click', () => showSection(homeSection));
    });

    if (backToSeatsBtn) {
        backToSeatsBtn.addEventListener('click', () => showSection(seatSelectionSection));
    }

    // ─── Search Functionality ──────────────────────────────────────────────
    const searchInput   = document.getElementById('search-input');
    const searchBtn     = document.getElementById('search-btn');
    const movieCols     = document.querySelectorAll('.movie-col');
    const noResultsMsg  = document.getElementById('no-results-msg');
    const noResultsQry  = document.getElementById('no-results-query');

    function filterMovies() {
        const query = searchInput.value.trim().toLowerCase();
        let visibleCount = 0;

        movieCols.forEach(col => {
            const name = col.getAttribute('data-movie-name').toLowerCase();
            if (!query || name.includes(query)) {
                col.classList.remove('d-none');
                visibleCount++;
            } else {
                col.classList.add('d-none');
            }
        });

        if (query && visibleCount === 0) {
            noResultsQry.textContent = searchInput.value.trim();
            noResultsMsg.style.display = 'block';
        } else {
            noResultsMsg.style.display = 'none';
        }

        // Scroll to movie section when a search is executed
        if (query) {
            document.getElementById('movies').scrollIntoView({ behavior: 'smooth' });
        }
    }

    // Button click
    if (searchBtn) searchBtn.addEventListener('click', filterMovies);

    // Live filter as you type (optional but great UX)
    if (searchInput) {
        searchInput.addEventListener('input', filterMovies);
        // Also support pressing Enter
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') { e.preventDefault(); filterMovies(); }
        });
    }

    // Prevent default form submit (keep existing guard)
    const searchForm = document.querySelector('form[role="search"]');
    if (searchForm) searchForm.addEventListener('submit', (e) => e.preventDefault());
});
