async function getWeather() {

    const city = document.getElementById("cityInput").value;

    if (city === "") {
        alert("Please enter a city name");
        return;
    }
// next

    const apiKey = "cc617a192aad471085c162052262805";

    const url = `http://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=yes`;

    try {

        const response = await fetch(url);

        const data = await response.json();

        if (data.error) {
            alert("City not found");
            return;
        }

        document.getElementById("weatherCard").style.display = "block";

        document.getElementById("cityName").innerText =
            `${data.location.name}, ${data.location.country}`;

        document.getElementById("temperature").innerText =
            `${data.current.temp_c}°C`;

        document.getElementById("condition").innerText =
            data.current.condition.text;

        document.getElementById("humidity").innerText =
            data.current.humidity;

        document.getElementById("wind").innerText =
            data.current.wind_kph;

        document.getElementById("weatherIcon").src =
            "https:" + data.current.condition.icon;

    } catch (error) {
        alert("Something went wrong");
        console.log(error);
    }
}