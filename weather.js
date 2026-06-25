const apiKey = "20da423906ccf27bec8c2d81c8f4a2eb";
const weatherDisplay = document.querySelector(".weatherData");
const cityInput = document.querySelector("#cityName")
const searchForm = document.querySelector("form");
const weatherIcon = document.querySelector(".icon");

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const city = cityInput.value;
    if (city) fetchWeather(city);
});
async function fetchWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("City not found.");
        const data = await response.json();
        const temperature = data.main.temp;
        const feelsLike   = data.main.feels_like;
        const humidity    = data.main.humidity;
        const windSpeed   = data.wind.speed;
        const description = data.weather[0].description;
        const iconCode    = data.weather[0].icon;
        weatherDisplay.querySelector(".temp").textContent = `${temperature}°C`;
        weatherDisplay.querySelector(".desc").textContent = description;
        weatherIcon.innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}.png">`;
        const details = [
            `Feels Like: ${feelsLike}°C`,`Humidity: ${humidity}%`,`Wind Speed: ${windSpeed} m/s`,
        ];
        weatherDisplay.querySelector(".details").innerHTML = details.map((item) => `<div>${item}</div>`).join("");
    } catch (error) {
        weatherDisplay.querySelector(".temp").textContent = "";
        weatherDisplay.querySelector(".desc").textContent = "Oops Error!";
        weatherIcon.innerHTML = "";
    }
}