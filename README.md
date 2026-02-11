# 🌤 Weather Forecast Web App

## 📌 Goal Description

Build a **professional Weather Forecast Web App** with real-time data, city search, and a fully responsive design.

This project uses the **Open-Meteo API** (no API key required), making it easy to deploy and test immediately.

---

## 🚀 Features

* 🔍 City search with autocomplete
* 🌡 Current weather display
* 📅 5-day weather forecast
* 🔄 Temperature unit toggle (°C / °F)
* 🎨 Dynamic background based on weather
* 💎 Glassmorphism UI design
* 📱 Fully responsive layout
* ⚡ Real-time API integration
* 💾 Last searched city stored in localStorage
* ❗ Error handling for invalid cities or network issues
* ⏳ Loading animation while fetching data

---

## 🏗 Project Structure

```
weather-app/
│
├── index.html        # Main HTML structure
├── style.css         # Styling (glassmorphism + responsive design)
│
└── js/
    ├── api.js        # Handles Open-Meteo API requests
    ├── ui.js         # Manages DOM updates & UI logic
    ├── utils.js      # Helper functions
    └── app.js        # Main app initialization
```

---

## 📄 File Details

### 1️⃣ index.html

* Semantic HTML5 structure
* Search input with autocomplete dropdown
* Current weather container
* 5-day forecast container
* Unit toggle switch

---

### 2️⃣ style.css

* CSS variables for theme colors
* Flexbox & Grid layout
* Glassmorphism card design
* Loading animations
* Responsive breakpoints

---

### 3️⃣ js/api.js

Handles API communication with Open-Meteo.

Functions:

* `fetchCity(query)` → Fetch city search results
* `fetchWeather(lat, lon)` → Fetch current + forecast weather

---

### 4️⃣ js/ui.js

Handles UI rendering and interactions.

Functions:

* `renderCurrentWeather(data)`
* `renderForecast(data)`
* `updateBackground(weatherCode)`
* `showLoader()`
* `hideLoader()`
* `showError(message)`

---

### 5️⃣ js/utils.js

Helper utilities:

* Temperature conversion (°C ↔ °F)
* Date formatting
* Weather code → icon mapping

---

### 6️⃣ js/app.js

Main application controller:

* Event listeners for search & unit toggle
* App initialization
* Load last searched city from localStorage

---

## 🔍 Verification Plan

### ✅ Manual Testing Checklist

#### 🔎 Search Function

* Type a city name (e.g., "London")
* Verify autocomplete suggestions appear
* Select a city
* Confirm weather data loads correctly

#### 🌡 Current Weather

* Verify:

  * Temperature
  * Humidity
  * Wind speed
  * Correct weather icon

#### 📅 Forecast

* Verify:

  * 5-day forecast is displayed
  * Dates are correct
  * Icons match weather conditions

#### 🔄 Unit Toggle

* Switch between °C and °F
* Verify all temperatures update instantly

#### 💾 Persistence

* Refresh page
* Verify last searched city loads automatically

#### 📱 Responsive Design

* Resize browser to mobile width
* Verify layout adapts properly

#### ❗ Error Handling

* Enter invalid city name → Show error message
* Disconnect network → Show error message

---

## 🌍 API Used

**Open-Meteo API**

* No API key required
* Free and easy deployment
* Provides real-time weather and forecast data

---

## 🛠 Tech Stack

* HTML5
* CSS3 (Glassmorphism + Responsive Design)
* Vanilla JavaScript (ES6 Modules)
* Open-Meteo API
