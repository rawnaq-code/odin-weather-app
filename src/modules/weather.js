function processWeatherData(data) {
    const current = data.currentConditions;

    const weather = {
        location: data.resolvedAddress,
        description: data.description,
        current: {
            temperature: current.temp,
            feelsLike: current.feelslike,
            humidity: current.humidity,
            windSpeed: current.windspeed,
            conditions: current.conditions,
            icon: current.icon
        },
        forecast: data.days.slice(0, 5).map(day => {
            return {
                date: day.datetime,
                maxTemperature: day.tempmax,
                minTemperature: day.tempmin,
                conditions: day.conditions,
                icon: day.icon
            };
        })
    };

    return weather;
}

export { processWeatherData };
