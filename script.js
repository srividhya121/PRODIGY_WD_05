// ===== Your OpenWeatherMap API Key =====
// 👉 Paste your API key below (replace YOUR_API_KEY_HERE)
const apiKey = "YOUR_API_KEY_HERE";

// ===== Get HTML elements =====
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const loader = document.getElementById("loader");
const errorMsg = document.getElementById("error");
const weatherBox = document.getElementById("weather");

const cityName = document.getElementById("cityName");
const weatherIcon = document.getElementById("weatherIcon");
const temp = document.getElementById("temp");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

// ===== Fetch weather from API =====
async function getWeather(city) {
  // Show loader, hide weather & error
  loader.style.display = "block";
  weatherBox.style.display = "none";
  errorMsg.style.display = "none";

  try {
    // API URL with city name, API key, and metric units
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);

    // If city not found, throw error
    if (!response.ok) throw new Error("City not found");

    const data = await response.json();
    displayWeather(data);
  } catch (err) {
    showError("❌ City not found. Please try again.");
  } finally {
    loader.style.display = "none";
  }
}

// ===== Display weather data =====
function displayWeather(data) {
  cityName.textContent = `${data.name}, ${data.sys.country}`;
  temp.textContent = `${Math.round(data.main.temp)}°C`;
  condition.textContent = data.weather[0].description;
  humidity.textContent = `${data.main.humidity}%`;
  wind.textContent = `${data.wind.speed} m/s`;

  // Set weather icon from OpenWeatherMap
  const iconCode = data.weather[0].icon;
  weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
  weatherIcon.alt = data.weather[0].description;

  // Change background based on weather
  changeBackground(data.weather[0].main);

  // Show weather card
  weatherBox.style.display = "block";
}

// ===== Change background dynamically =====
function changeBackground(weather) {
  // Remove old weather classes
  document.body.className = "";

  // Add new class based on weather condition
  const type = weather.toLowerCase();

  if (type.includes("clear")) document.body.classList.add("clear");
  else if (type.includes("cloud")) document.body.classList.add("clouds");
  else if (type.includes("rain") || type.includes("drizzle")) document.body.classList.add("rain");
  else if (type.includes("snow")) document.body.classList.add("snow");
  else if (type.includes("thunder")) document.body.classList.add("thunder");
  else if (type.includes("mist") || type.includes("fog") || type.includes("haze")) document.body.classList.add("mist");
}

// ===== Show error message =====
function showError(message) {
  errorMsg.textContent = message;
  errorMsg.style.display = "block";
  weatherBox.style.display = "none";
}

// ===== Event listeners =====
searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
});

// Allow pressing "Enter" to search
cityInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    const city = cityInput.value.trim();
    if (city) getWeather(city);
  }
});

// ===== Load default city on first open =====
window.addEventListener("load", () => getWeather("Hyderabad"));