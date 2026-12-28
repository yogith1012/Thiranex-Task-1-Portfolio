// Render Weather page
export function renderWeather() {

    const pageContent = document.getElementById("page-content");

    pageContent.innerHTML = `

        <div class="weather-section">

            <h2>🌤️ Weather Dashboard</h2>

            <p>Check the current weather in your city.</p>

            <form id="weather-form">

                <input
                    type="text"
                    id="weather-city"
                    placeholder="Enter city name..."
                    required
                >

                <button type="submit">Search</button>

            </form>

            <p id="weather-message" role="status"></p>

            <div id="weather-result"></div>

        </div>

    `;

    document.getElementById("weather-form").addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const city = document.getElementById("weather-city").value.trim();

            getWeather(city);

        }
    );
}

// Fetch weather data
async function getWeather(city) {

    const message = document.getElementById("weather-message");
    const result = document.getElementById("weather-result");

    try {

        message.textContent = "Loading weather...";
        result.innerHTML = "";

        // Get city coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Try another city.");
        }

        const location = geoData.results[0];

        // Get weather data
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // Display weather information
        result.innerHTML = `

            <div class="weather-result-card">

                <h2>${location.name}, ${location.country}</h2>

                <h1>${current.temperature_2m}°C</h1>

                <p>${getWeatherDescription(current.weather_code)}</p>

                <div class="weather-details">

                    <div>
                        <h3>💧 Humidity</h3>
                        <p>${current.relative_humidity_2m}%</p>
                    </div>

                    <div>
                        <h3>💨 Wind Speed</h3>
                        <p>${current.wind_speed_10m} km/h</p>
                    </div>

                </div>

            </div>

        `;

        message.textContent = "";

    } catch (error) {

        message.textContent = error.message;

    }
}

// Convert weather codes
function getWeatherDescription(code) {

    if (code === 0) return "Clear Sky";
    if (code === 1) return "Mainly Clear";
    if (code === 2) return "Partly Cloudy";
    if (code === 3) return "Overcast";
    if ([45, 48].includes(code)) return "Fog";
    if ([51, 53, 55].includes(code)) return "Drizzle";
    if ([61, 63, 65].includes(code)) return "Rain";
    if ([71, 73, 75].includes(code)) return "Snow";
    if ([80, 81, 82].includes(code)) return "Rain Showers";
    if ([95, 96, 99].includes(code)) return "Thunderstorm";

    return "Weather information unavailable";
}