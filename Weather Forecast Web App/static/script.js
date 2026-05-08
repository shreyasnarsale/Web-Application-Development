// wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.getElementById('searchForm');
    const cityInput = document.getElementById('cityInput');
    const weatherInfo = document.getElementById('weatherInfo');
    const loading = document.getElementById('loading');
    const errorAlert = document.getElementById('errorAlert');
    const errorMessage = document.getElementById('errorMessage');

    // Handle form submission
    searchForm.addEventListener('submit', async (e) => {
        e.preventDefault(); // Prevent page reload
        
        const city = cityInput.value.trim();
        if (!city) return;

        // Hide previous results and errors, show loading
        weatherInfo.classList.add('d-none');
        errorAlert.classList.add('d-none');
        loading.classList.remove('d-none');

        try {
            // Fetch weather data from Flask backend API
            const response = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
            const data = await response.json();

            // Handle non-200 responses (e.g. city not found)
            if (!response.ok) {
                throw new Error(data.error || 'Failed to fetch weather data');
            }

            // Update DOM with fetched data
            updateUI(data);

            // Hide loading, show results
            loading.classList.add('d-none');
            weatherInfo.classList.remove('d-none');

        } catch (error) {
            // Hide loading, show error message
            loading.classList.add('d-none');
            errorMessage.textContent = error.message;
            errorAlert.classList.remove('d-none');
        }
    });

    /**
     * Updates the DOM elements with the weather data
     * @param {Object} data The weather data object from the backend
     */
    function updateUI(data) {
        // --- Current Weather ---
        document.getElementById('cityName').textContent = `${data.current.city}, ${data.current.country}`;
        
        // Format Date
        const date = new Date(data.current.dt * 1000); // API returns seconds, JS needs milliseconds
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute:'2-digit' };
        document.getElementById('currentDate').textContent = date.toLocaleDateString('en-US', options);
        
        document.getElementById('currentTemp').textContent = `${data.current.temp}°C`;
        document.getElementById('currentDesc').textContent = data.current.description;
        document.getElementById('humidity').textContent = `${data.current.humidity}%`;
        document.getElementById('windSpeed').textContent = `${data.current.wind_speed} m/s`;
        document.getElementById('pressure').textContent = `${data.current.pressure} hPa`;
        
        // Set icon
        const iconCode = data.current.icon;
        document.getElementById('currentIcon').src = `https://openweathermap.org/img/wn/${iconCode}@4x.png`;

        // --- 5-Day Forecast ---
        const forecastContainer = document.getElementById('forecastContainer');
        forecastContainer.innerHTML = ''; // Clear previous forecast

        data.forecast.forEach(day => {
            // Format the forecast date (e.g., 'Mon, 12 Oct')
            const forecastDate = new Date(day.date);
            const dateStr = forecastDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
            
            // Create the forecast HTML element
            const col = document.createElement('div');
            col.className = 'col-6 col-sm-4 col-md-2';
            
            col.innerHTML = `
                <div class="forecast-item h-100">
                    <h6 class="mb-2 fw-bold">${dateStr}</h6>
                    <img src="https://openweathermap.org/img/wn/${day.icon}@2x.png" alt="Icon" class="forecast-icon mb-1">
                    <p class="fs-5 fw-bold mb-1">${day.temp}°C</p>
                    <small class="d-block text-capitalize" style="font-size: 0.8rem;">${day.description}</small>
                </div>
            `;
            
            forecastContainer.appendChild(col);
        });
    }
});
