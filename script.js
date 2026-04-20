async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const apiKey = "374236ba9b1272608992d48ec440adff";
  
    if (!city) {
      alert("Please enter a city name");
      return;
    }
  
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
    try {
      const response = await fetch(url);
      const data = await response.json();
  
      if (data.cod !== 200) {
        document.getElementById("weatherResult").innerHTML = "City not found!";
        return;
      }
  
      const temp = data.main.temp;
      const weather = data.weather[0].description;
      const icon = data.weather[0].icon;
  
      document.getElementById("weatherResult").innerHTML = `
        <img src="https://openweathermap.org/img/wn/${icon}@2x.png" alt="weather icon">
        <div class="temp">${temp}°C</div>
        <div class="desc">${weather}</div>
        <div class="city">${city}</div>
      `;
    } catch (error) {
      document.getElementById("weatherResult").innerHTML = "Error fetching data!";
    }
  }