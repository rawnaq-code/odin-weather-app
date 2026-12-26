import { getWeather } from "./api.js";
import { processWeatherData } from "./weather.js";

import {
    displayWeather,
    displayLoading,
    displayError,
    clearStatus,
    updateUnitButtons
} from "./dom.js";

const weatherForm = document.querySelector("#weather-form");
const locationInput = document.querySelector("#location-input");

const celsiusButton = document.querySelector("#celsius");
const fahrenheitButton = document.querySelector("#fahrenheit");

let currentWeather = null;
let currentUnit = "celsius";

async function searchWeather(location) {
    displayLoading();

    try {
        const data = await getWeather(location);

        console.log(data);

        const weather = processWeatherData(data);

        console.log(weather);

        currentWeather = weather;

        clearStatus();

        displayWeather(currentWeather, currentUnit);
    } catch (error) {
        displayError(error.message);
    }
}

weatherForm.addEventListener("submit", event => {
    event.preventDefault();

    const location = locationInput.value.trim();

    if (location === "") {
        return;
    }

    searchWeather(location);
});

celsiusButton.addEventListener("click", () => {
    currentUnit = "celsius";

    updateUnitButtons(currentUnit);

    if (currentWeather) {
        displayWeather(currentWeather, currentUnit);
    }
});

fahrenheitButton.addEventListener("click", () => {
    currentUnit = "fahrenheit";

    updateUnitButtons(currentUnit);

    if (currentWeather) {
        displayWeather(currentWeather, currentUnit);
    }
});
