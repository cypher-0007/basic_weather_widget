const apiKey = "402bd6b2c659f22427bc17683434bcb4";

function getLocation() {
  const loading = document.getElementById("loading");
  loading.classList.remove("hidden");

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(showPosition, showError);
  } else {
    alert("Geolocation not supported");
  }
}

function showPosition(position) {
  const lat = position.coords.latitude;
  const lon = position.coords.longitude;

  document.getElementById("coords").innerText =
    `Lat: ${lat.toFixed(4)} | Lon: ${lon.toFixed(4)}`;

  getWeather(lat, lon);
}

function getWeather(lat, lon) {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      document.getElementById("loading").classList.add("hidden");

      const temp = data.main.temp;
      const city = data.name;
      const desc = data.weather[0].description;

      document.getElementById("weather").innerHTML = `
        <p class="text-xl font-bold">${city}</p>
        <p class="text-3xl my-2">${temp}°C</p>
        <p class="capitalize">${desc}</p>
      `;
    })
    .catch(err => {
      document.getElementById("loading").innerText = "Error fetching weather";
      console.log(err);
    });
}

function showError() {
  document.getElementById("loading").innerText = "Location access denied";
}