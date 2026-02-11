const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

/**
 * Fetch city data from Open-Meteo Geocoding API.
 * @param {string} query - City name to search for.
 * @returns {Promise<Array>} - List of matching cities.
 */
export async function fetchCity(query) {
    if (!query || query.length < 2) return [];
    
    try {
        const response = await fetch(`${GEOCODING_URL}?name=${encodeURIComponent(query)}&count=5&language=en&format=json`);
        if (!response.ok) throw new Error('Geocoding API error');
        const data = await response.json();
        return data.results || [];
    } catch (error) {
        console.error('Error fetching city:', error);
        throw error;
    }
}

/**
 * Fetch weather data from Open-Meteo Weather API.
 * @param {number} lat - Latitude.
 * @param {number} lon - Longitude.
 * @returns {Promise<Object>} - Weather data.
 */
export async function fetchWeather(lat, lon) {
    try {
        const params = new URLSearchParams({
            latitude: lat,
            longitude: lon,
            current: 'temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m,is_day',
            daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',
            timezone: 'auto',
            forecast_days: 6 
        });

        const response = await fetch(`${WEATHER_URL}?${params.toString()}`);
        if (!response.ok) throw new Error('Weather API error');
        return await response.json();
    } catch (error) {
        console.error('Error fetching weather:', error);
        throw error;
    }
}
