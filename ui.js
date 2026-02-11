import { formatDate, getWeatherInfo, celsiusToFahrenheit } from './utils.js';

const currentTempEl = document.getElementById('current-temp');
const currentCityEl = document.getElementById('city-name');
const currentDateEl = document.getElementById('current-date');
const weatherDescEl = document.getElementById('weather-desc');
const currentIconEl = document.getElementById('current-icon');
const windSpeedEl = document.getElementById('wind-speed');
const humidityEl = document.getElementById('humidity');
const forecastGrid = document.getElementById('forecast-grid');
const loader = document.getElementById('loader');
const weatherContent = document.querySelector('.weather-content');
const searchResults = document.getElementById('search-results');
const errorToast = document.getElementById('error-message');
const errorText = document.getElementById('error-text');
const closeErrorBtn = document.getElementById('close-error');

let currentUnit = 'C'; // 'C' or 'F'

export function setUnit(unit) {
    currentUnit = unit;
}

export function showLoader() {
    loader.classList.remove('hidden');
    weatherContent.classList.add('hidden');
}

export function hideLoader() {
    loader.classList.add('hidden');
    weatherContent.classList.remove('hidden');
}

export function showError(message) {
    errorText.textContent = message;
    errorToast.classList.remove('hidden');
    setTimeout(() => {
        errorToast.classList.add('hidden');
    }, 5000);
}

closeErrorBtn.addEventListener('click', () => {
    errorToast.classList.add('hidden');
});

export function renderCurrentWeather(data, city, weatherData) {
    currentCityEl.textContent = `${city.name}, ${city.country_code || ''}`;
    currentDateEl.textContent = formatDate(new Date());

    const { temperature_2m, weather_code, wind_speed_10m, relative_humidity_2m, is_day } = weatherData.current;

    // Store raw temperature for toggling
    currentTempEl.dataset.rawTemp = temperature_2m;
    updateTemperatureDisplay();

    const info = getWeatherInfo(weather_code, is_day);
    weatherDescEl.textContent = info.description;
    currentIconEl.textContent = info.icon; // Using emoji for now
    currentIconEl.style.fontSize = '4rem';

    windSpeedEl.textContent = `${wind_speed_10m} km/h`;
    humidityEl.textContent = `${relative_humidity_2m}%`;

    updateBackground(weather_code, is_day);
}

export function renderForecast(dailyData) {
    forecastGrid.innerHTML = '';

    // dailyData.time is an array of dates
    // We start from index 1 because index 0 is today
    for (let i = 1; i < 6; i++) {
        if (!dailyData.time[i]) break;

        const date = dailyData.time[i];
        const maxTemp = dailyData.temperature_2m_max[i];
        const minTemp = dailyData.temperature_2m_min[i];
        const code = dailyData.weather_code[i];

        const info = getWeatherInfo(code, 1); // Assume day for icons in forecast

        const card = document.createElement('div');
        card.className = 'forecast-card glass';

        card.innerHTML = `
            <span class="forecast-day">${formatDate(date, true)}</span>
            <span class="forecast-icon">${info.icon}</span>
            <div class="forecast-temp">
                <span class="max-temp" data-val="${maxTemp}">${formatTemp(maxTemp)}</span> / 
                <span class="min-temp" data-val="${minTemp}">${formatTemp(minTemp)}</span>
            </div>
        `;
        forecastGrid.appendChild(card);
    }
}

export function renderSearchResults(results, onSelect) {
    searchResults.innerHTML = '';
    if (results.length === 0) {
        searchResults.classList.add('hidden');
        return;
    }

    results.forEach(city => {
        const li = document.createElement('li');
        li.textContent = `${city.name}, ${city.admin1 || ''} ${city.country_code || ''}`;
        li.addEventListener('click', () => {
            onSelect(city);
            searchResults.classList.add('hidden');
            document.getElementById('city-search').value = city.name;
        });
        searchResults.appendChild(li);
    });
    searchResults.classList.remove('hidden');
}

export function updateTemperatureDisplay() {
    // Update current temp
    const currentRaw = parseFloat(currentTempEl.dataset.rawTemp);
    if (!isNaN(currentRaw)) {
        currentTempEl.textContent = formatTemp(currentRaw, false); // Just number
    }

    // Update forecast temps
    document.querySelectorAll('.max-temp').forEach(el => {
        const val = parseFloat(el.dataset.val);
        el.textContent = formatTemp(val);
    });
    document.querySelectorAll('.min-temp').forEach(el => {
        const val = parseFloat(el.dataset.val);
        el.textContent = formatTemp(val);
    });
}

function formatTemp(value, withUnit = true) {
    let temp = value;
    if (currentUnit === 'F') {
        temp = celsiusToFahrenheit(value);
    }
    return `${Math.round(temp)}${withUnit ? '°' : ''}`;
}

function updateBackground(code, isDay) {
    let gradient = '';
    if (isDay) {
        if (code <= 1) gradient = 'linear-gradient(135deg, #4facfe, #00f2fe)'; // Sunny
        else if (code <= 3) gradient = 'linear-gradient(135deg, #a18cd1, #fbc2eb)'; // Cloudy
        else if (code >= 51) gradient = 'linear-gradient(135deg, #373b44, #4286f4)'; // Rain
        else gradient = 'linear-gradient(135deg, #89f7fe, #66a6ff)'; // Default Day
    } else {
        gradient = 'linear-gradient(135deg, #09203f, #537895)'; // Night
    }
    document.body.style.background = gradient;
}
