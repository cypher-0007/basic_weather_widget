const apiKey = "402bd6b2c659f22427bc17683434bcb4";

function getLocation(){
    const loading = document.getElementById("loading");
    loading.classList.remove("hidden");

    if(navigator.geolocation){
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

function getWeather(lat, lon){
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    fetch(url)
    .then(res =>res.json)
    .then(res)
    
}