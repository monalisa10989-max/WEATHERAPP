  const apiKey = "9b0e44a69f858837a2aa27678e15a2bc";
  
  function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    const result = document.getElementById("result");
  
    if (!city) {
      result.innerHTML = "❗ Please enter a city name.";
      return;
    }
  
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
  
    fetch(url)
      .then(res => res.json())
      .then(data => {
        if (data.cod === "404") {
          result.innerHTML = "❌ City not found!";
          return;
        }
        result.innerHTML = `
           place(🏙️) : ${data.name} <br>
           temp(🌡️) : ${data.main.temp}°C<br>
           weather(🌦️) : ${data.weather[0].description}<br>
           humidity(💦) : ${data.main.humidity}% <br>
           speed(💨) : ${data.wind.speed} m/s <br>
           wind direction(💨⬆️) : ${data.wind.deg} degree<br>
           visibility(🌫️) : ${data.visibility} <br> 
           code(📬) : ${data.cod} <br>

                  `;
     })
     .catch(() => {
       result.innerHTML = "⚠️ Error fetching data.";
     });
 }



