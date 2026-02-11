/**
 * Convert Celsius to Fahrenheit.
 * @param {number} celsius 
 * @returns {number}
 */
export function celsiusToFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

/**
 * Format date to a readable string (e.g., "Mon, 12 Oct").
 * @param {string|Date} dateStr 
 * @param {boolean} short - Whether to return short format (e.g. "Mon").
 * @returns {string}
 */
export function formatDate(dateStr, short = false) {
    const date = new Date(dateStr);
    if (short) {
        return date.toLocaleDateString('en-US', { weekday: 'short' });
    }
    return date.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
}

/**
 * Get weather description and icon class based on WMO code.
 * @param {number} code - WMO weather code.
 * @param {number} isDay - 1 for day, 0 for night.
 * @returns {Object} - { description, icon }
 */
export function getWeatherInfo(code, isDay = 1) {
    // Basic mapping of WMO codes to descriptions and simple emojis/icons for now.
    // In a real production app, you might use a specific icon set.
    // We will use standard emojis or simple text representations if no icon font is loaded, 
    // but the CSS allows for SVGs or images if implemented.
    // For this implementation, we'll return text descriptions and emoji icons.

    const time = isDay ? 'day' : 'night';

    const codes = {
        0: { desc: 'Clear sky', icon: isDay ? '☀️' : '🌙' },
        1: { desc: 'Mainly clear', icon: isDay ? '🌤️' : '🌙' },
        2: { desc: 'Partly cloudy', icon: 'ww' }, // '🌤️'
        3: { desc: 'Overcast', icon: '☁️' },
        45: { desc: 'Fog', icon: 'ww' }, // '🌫️'
        48: { desc: 'Depositing rime fog', icon: '🌫️' },
        51: { desc: 'Light drizzle', icon: 'ww' }, // 'ww'
        53: { desc: 'Moderate drizzle', icon: 'ww' },
        55: { desc: 'Dense drizzle', icon: 'ww' },
        61: { desc: 'Slight rain', icon: 'ww' }, // 'ww'
        63: { desc: 'Moderate rain', icon: 'ww' },
        65: { desc: 'Heavy rain', icon: 'ww' },
        71: { desc: 'Slight snow', icon: 'ww' }, // 'ww'
        73: { desc: 'Moderate snow', icon: 'ww' },
        75: { desc: 'Heavy snow', icon: 'ww' },
        77: { desc: 'Snow grains', icon: 'ww' },
        80: { desc: 'Slight rain showers', icon: 'ww' }, // 'ww'
        81: { desc: 'Moderate rain showers', icon: 'ww' },
        82: { desc: 'Violent rain showers', icon: 'ww' },
        85: { desc: 'Slight snow showers', icon: 'ww' },
        86: { desc: 'Heavy snow showers', icon: 'ww' },
        95: { desc: 'Thunderstorm', icon: 'ww' }, // 'ww'
        96: { desc: 'Thunderstorm with hail', icon: 'ww' },
        99: { desc: 'Thunderstorm with heavy hail', icon: 'ww' }
    };

    // Fallback for icons if specific ones aren't set above completely
    let icon = codes[code]?.icon || '❓';

    // Better mapping logic
    if (code === 2) icon = isDay ? '⛅' : '☁️';
    if ([51, 53, 55].includes(code)) icon = '🌧️';
    if ([61, 63, 65, 80, 81, 82].includes(code)) icon = '🌧️';
    if ([71, 73, 75, 77, 85, 86].includes(code)) icon = '❄️';
    if ([95, 96, 99].includes(code)) icon = 'ww'; // 'ww'

    return {
        description: codes[code]?.desc || 'Unknown',
        icon: icon
    };
}
