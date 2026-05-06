console.log("Weather App is Loading...");

// 1. VARIABLE-KA API KEY: Halkan geli furahaaga dhabta ah
const apiKey = "DHEJI_API_KEY_GAAGA_HALKAN";

const searchBtn = document.getElementById("search-btn");
const cityInput = document.getElementById("city-input");
 
// 2. EVENT LISTENER: Waa inuusan lahaan space 'click' dhexdiisa
searchBtn.addEventListener("click", () => {
  const city = cityInput.value;
  if (city) {
    getWeather(city);
  } else {
    alert("Fadlan magaca magaalada qor.");
  }``
});

// 3. FETCH FUNCTION: Keenista xogta
async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Haddii magaalada la waayo
    if (data.cod === "404") {
      alert("Magaalada lama helin! Hubi hiddaha.");
      return;
    }

    // Tus xogta markii ay si sax ah u timaado
    document.querySelector(".weather-info").style.display = "block";
    document.getElementById("city-name").innerText = data.name;
    document.getElementById("temp").innerText =
      `${Math.round(data.main.temp)}°C`;
    document.getElementById("description").innerText =
      data.weather[0].description;
  } catch (error) {
    console.error("Cillad dhacday:", error);
  }
}
