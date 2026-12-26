const BASE_URL = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/";

async function getWeather(location) {
    const url = `${BASE_URL}${encodeURIComponent(location)}?unitGroup=metric&include=current,days&contentType=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Unable to find weather for this location.");
    }

    const data = await response.json();

    return data;
}

export { getWeather };
