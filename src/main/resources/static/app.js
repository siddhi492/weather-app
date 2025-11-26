function getWeather() {
    let city = document.getElementById("cityInput").value;

    fetch(`/weather?city=${city}`)
        .then(res => res.json())
        .then(data => {

            let icon = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;

            let celsius = data.main.temp;
            let fahrenheit = (celsius * 9/5 + 32).toFixed(1);

            let today = new Date().toISOString().split("T")[0];
            let weekday = new Date().toLocaleString('en-us', { weekday: 'long' });

            let html = `
                <div class="weather-card">
                    <div class="city-name">${data.name}</div>

                    <div class="location-row">
                        📍 ${data.name}, ${data.sys.country}
                    </div>

                    <div class="date-row">
                        📅 ${today} | ${weekday}
                    </div>

                    <hr>

                    <div class="temp-row">
                        <span>${celsius} °C | ${fahrenheit} °F</span>
                        <img src="${icon}" class="weather-icon">
                    </div>

                    <div class="condition">
                        ${data.weather[0].description.charAt(0).toUpperCase() + data.weather[0].description.slice(1)}
                    </div>

                    <div class="details">
                        Humidity: ${data.main.humidity}% <br>
                        Pressure: ${data.main.pressure} hPa <br>
                        Wind: ${data.wind.speed} km/h
                    </div>
                </div>
            `;

            document.getElementById("result").innerHTML = html;
        })
        .catch(() => {
            document.getElementById("result").innerHTML =
                `<div class="weather-card">City not found!</div>`;
        });
}
