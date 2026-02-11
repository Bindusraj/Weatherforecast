import { fetchCity, fetchWeather } from './api.js';
import * as UI from './ui.js';


const searchInput = document.getElementById('city-search');
const searchBtn = document.getElementById('search-btn');
const unitToggle = document.getElementById('unit-toggle');
const celsiusBtn = unitToggle.querySelector('.celsius');
const fahrenheitBtn = unitToggle.querySelector('.fahrenheit');

let debounceTimer;

// Defaults
const DEFAULT_LAT = 51.51; // London
const DEFAULT_LON = -0.13;
const DEFAULT_CITY = { name: 'London', country_code: 'GB' };

async function loadWeather(lat, lon, cityInfo) {
    UI.showLoader();
    try {
        const data = await fetchWeather(lat, lon);
        UI.renderCurrentWeather(data, cityInfo, data);
        UI.renderForecast(data.daily);

        // Save to local storage
        localStorage.setItem('lastCity', JSON.stringify({ lat, lon, cityInfo }));
    } catch (error) {
        UI.showError('Failed to load weather data. Please try again.');
    } finally {
        UI.hideLoader();
    }
}

// Event Listeners
searchInput.addEventListener('input', (e) => {
    const query = e.target.value.trim();
    clearTimeout(debounceTimer);

    if (query.length < 2) {
        document.getElementById('search-results').classList.add('hidden');
        return;
    }

    debounceTimer = setTimeout(async () => {
        try {
            const results = await fetchCity(query);
            UI.renderSearchResults(results, (city) => {
                loadWeather(city.latitude, city.longitude, city);
            });
        } catch (error) {
            console.error(error);
        }
    }, 300);
});

// Hide search results on click outside
document.addEventListener('click', (e) => {
    if (!e.target.closest('.search-container')) {
        document.getElementById('search-results').classList.add('hidden');
    }
});

searchBtn.addEventListener('click', () => {
    // Trigger search if input has value (handled by input event mostly, but for robust UX)
    const query = searchInput.value.trim();
    if (query) {
        // Force immediate search or selection if implemented
        // For now, relies on the autocomplete selection for coordinates
    }
});

unitToggle.addEventListener('click', () => {
    const isC = celsiusBtn.classList.contains('active');
    if (isC) {
        celsiusBtn.classList.remove('active');
        fahrenheitBtn.classList.add('active');
        UI.setUnit('F');
    } else {
        fahrenheitBtn.classList.remove('active');
        celsiusBtn.classList.add('active');
        UI.setUnit('C');
    }
    UI.updateTemperatureDisplay();
});

// Initial Load
function init() {
    const saved = localStorage.getItem('lastCity');
    if (saved) {
        const { lat, lon, cityInfo } = JSON.parse(saved);
        loadWeather(lat, lon, cityInfo);
    } else {
        loadWeather(DEFAULT_LAT, DEFAULT_LON, DEFAULT_CITY);
    }
}

init();
