# 🌤️ Weather Web Application

A modern, responsive weather web app built with **vanilla HTML, CSS, and JavaScript**. Search any city worldwide and get real-time weather information powered by the OpenWeatherMap API.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)
![API](https://img.shields.io/badge/OpenWeatherMap-API-orange)

---

## ✨ Features

- 🔍 Search weather by city name
- 🌡️ Real-time temperature display in Celsius
- 💧 Humidity percentage
- 💨 Wind speed in m/s
- 🖼️ Dynamic weather icons from OpenWeatherMap
- 🎨 Background changes based on weather conditions (clear, cloudy, rain, snow, thunder, mist)
- ⚡ Smooth loading animation
- ❌ Error handling for invalid city names
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⌨️ Press Enter to search
- 🪟 Glassmorphism UI with blur effects

---

## 📁 Folder Structure

       weather/
├── index.html      # Page structure and layout
├── style.css       # Styling, animations, dynamic themes
├── script.js       # Game logic and API integration
└── README.md       # Project documentation
---

## 🛠️ Built With

- **HTML5** — Page structure
- **CSS3** — Styling, glassmorphism, animations, responsive design
- **Vanilla JavaScript** — Async/await, Fetch API, DOM manipulation
- **OpenWeatherMap API** — Live weather data

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, Safari)
- **VS Code** with the **Live Server** extension (recommended)
- A free **OpenWeatherMap API key**

### Installation

1. **Clone this repository**
````bash
   git clone https://github.com/leoxzayn/weather.git
   cd weather
````

2.  **Get your free API key**

      - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
      - Go to your dashboard → **My API Keys**
      - Copy your API key (new keys take 10 min – 2 hours to activate)

3.  **Add your API key**

      - Open `script.js`
      - Replace `YOUR_API_KEY_HERE` on line 3 with your key:

    <!-- end list -->

````javascript
    const apiKey = "your_actual_api_key_here";
````

4.  **Run with Live Server**

      - Open the project folder in VS Code
      - Right-click `index.html` → **"Open with Live Server"**
      - Your app opens in the browser at `http://127.0.0.1:5500`

-----

## 🎮 How to Use

1.  Type any city name in the search box (e.g., "London", "Tokyo", "Hyderabad")
2.  Click **Search** or press **Enter**
3.  View real-time weather data including temperature, humidity, and wind speed
4.  Background changes based on the current weather conditions

-----

## 🔌 API Reference

This project uses the [OpenWeatherMap Current Weather Data API](https://openweathermap.org/current).

**Endpoint:**

````
https://api.openweathermap.org/data/2.5/weather?q={city}&appid={API_KEY}&units=metric
````

**Sample Response:**

````json
{
  "name": "London",
  "main": { "temp": 15.5, "humidity": 72 },
  "weather": [{ "main": "Clouds", "description": "scattered clouds", "icon": "03d" }],
  "wind": { "speed": 3.6 }
}
````

-----

## 🔮 Future Enhancements

  - [ ] 5-day weather forecast
  - [ ] Geolocation (auto-detect user's city)
  - [ ] Toggle between °C and °F
  - [ ] Sunrise and sunset times
  - [ ] Search history with localStorage
  - [ ] Air quality index (AQI)
  - [ ] Hourly weather forecast
  - [ ] Multiple language support

-----

## 🐛 Troubleshooting

**"City not found" for every city?**

  - Your API key might not be activated yet (wait 10 min – 2 hours after signup)
  - Test your key directly: `https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_KEY`
  - Make sure your API key is correctly pasted in `script.js`

**Background doesn't change?**

  - Hard refresh the page (`Ctrl + F5`) to clear cached styles

**Live Server not working?**

  - Install the **Live Server** extension by Ritwick Dey from the VS Code marketplace

-----

## 📝 What I Learned

  - Working with REST APIs using `fetch` and `async/await`
  - Handling loading states and API errors gracefully
  - Building responsive UIs with CSS Grid and Flexbox
  - Creating dynamic backgrounds based on real-time data
  - DOM manipulation with vanilla JavaScript
  - Securely managing API keys

-----
