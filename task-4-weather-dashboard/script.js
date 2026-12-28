// Get HTML elements
const cityInput = document.getElementById("city-input");
const searchButton = document.getElementById("search-btn");
const message = document.getElementById("message");

const cityName = document.getElementById("city-name");
const temperature = document.getElementById("temperature");
const humidity = document.getElementById("humidity");
const windSpeed = document.getElementById("wind-speed");
const description = document.getElementById("description");

// Search button event
searchButton.addEventListener("click", getWeather);

// Allow Enter key to search
cityInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        getWeather();
    }
});

// Get weather information
async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        message.textContent = "Please enter a city name!";
        return;
    }

    try {

        message.textContent = "Loading weather information...";
        searchButton.disabled = true;

        // Step 1: Get city coordinates
        const geoURL =
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);

        if (!geoResponse.ok) {
            throw new Error("Unable to find the city.");
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error("City not found. Please try another city.");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Fetch live weather data
        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;

        const weatherResponse = await fetch(weatherURL);

        if (!weatherResponse.ok) {
            throw new Error("Unable to fetch weather data.");
        }

        const weatherData = await weatherResponse.json();

        const currentWeather = weatherData.current;

        // Step 3: Display weather information
        cityName.textContent =
            `${location.name}, ${location.country}`;

        temperature.textContent =
            currentWeather.temperature_2m;

        humidity.textContent =
            currentWeather.relative_humidity_2m + "%";

        windSpeed.textContent =
            currentWeather.wind_speed_10m + " km/h";

        description.textContent =
            getWeatherDescription(currentWeather.weather_code);

        message.textContent = "";

    } catch (error) {

        message.textContent = error.message;

    } finally {

        searchButton.disabled = false;

    }
}

// Convert weather codes into descriptions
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