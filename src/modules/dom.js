function getTemperature(temperature, unit) {
    if (unit === "fahrenheit") {
        return Math.round((temperature * 9) / 5 + 32);
    }

    return Math.round(temperature);
}

function getWeatherIcon(icon) {
    const icons = {
        "clear-day": "☀️",
        "clear-night": "🌙",
        "partly-cloudy-day": "🌤️",
        "partly-cloudy-night": "☁️",
        "cloudy": "☁️",
        "rain": "🌧️",
        "showers-day": "🌦️",
        "showers-night": "🌧️",
        "thunder-rain": "⛈️",
        "thunder-showers-day": "⛈️",
        "thunder-showers-night": "⛈️",
        "snow": "❄️",
        "fog": "🌫️",
        "wind": "💨"
    };

    return icons[icon] || "🌡️";
}

function getWeatherTheme(icon) {
    if (icon.includes("thunder")) {
        return "stormy";
    }

    if (icon.includes("rain") || icon.includes("showers")) {
        return "rainy";
    }

    if (icon.includes("snow")) {
        return "snowy";
    }

    if (icon.includes("cloud") || icon.includes("fog")) {
        return "cloudy";
    }

    return "sunny";
}

function displayWeather(weather, unit) {
    const weatherContainer = document.querySelector("#weather-container");

    document.querySelector("#location").textContent = weather.location;
    document.querySelector("#description").textContent =
        weather.description || weather.current.conditions;

    document.querySelector("#weather-icon").textContent =
        getWeatherIcon(weather.current.icon);

    document.querySelector("#temperature").textContent =
        `${getTemperature(weather.current.temperature, unit)}°`;

    document.querySelector("#feels-like").textContent =
        `${getTemperature(weather.current.feelsLike, unit)}°`;

    document.querySelector("#humidity").textContent =
        `${weather.current.humidity}%`;

    document.querySelector("#wind-speed").textContent =
        `${weather.current.windSpeed} km/h`;

    displayForecast(weather.forecast, unit);

    document.body.className = getWeatherTheme(weather.current.icon);

    weatherContainer.classList.remove("hidden");
}

function displayForecast(forecast, unit) {
    const forecastContainer = document.querySelector("#forecast");

    forecastContainer.innerHTML = "";

    forecast.forEach(day => {
        const forecastCard = document.createElement("div");
        forecastCard.classList.add("forecast-card");

        const date = new Date(`${day.date}T00:00:00`);

        const dayName = date.toLocaleDateString("en-US", {
            weekday: "short"
        });

        const dayElement = document.createElement("p");
        dayElement.textContent = dayName;

        const iconElement = document.createElement("span");
        iconElement.textContent = getWeatherIcon(day.icon);

        const conditionElement = document.createElement("p");
        conditionElement.textContent = day.conditions;

        const temperatureElement = document.createElement("strong");

        temperatureElement.textContent =
            `${getTemperature(day.maxTemperature, unit)}° / ${getTemperature(day.minTemperature, unit)}°`;

        forecastCard.append(
            dayElement,
            iconElement,
            conditionElement,
            temperatureElement
        );

        forecastContainer.appendChild(forecastCard);
    });
}

function displayLoading() {
    const status = document.querySelector("#status");

    status.textContent = "Checking the weather...";

    document.querySelector("#weather-container").classList.add("hidden");
}

function displayError(message) {
    document.querySelector("#status").textContent = message;
}

function clearStatus() {
    document.querySelector("#status").textContent = "";
}

function updateUnitButtons(unit) {
    document.querySelector("#celsius").classList.toggle(
        "active",
        unit === "celsius"
    );

    document.querySelector("#fahrenheit").classList.toggle(
        "active",
        unit === "fahrenheit"
    );
}

export {
    displayWeather,
    displayLoading,
    displayError,
    clearStatus,
    updateUnitButtons
};
