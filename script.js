const inputBox = document.querySelector("#input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

checkWeather = async (city) => {
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=13a0a7bf9110aed0b9c60e36f804e039&units=metric`;
  const response = await fetch(apiUrl);
  const data = await response.json();
  console.log(data);

  if (data.cod === "404") {
    document.querySelector(".error").style.display = "flex";
    document.querySelector(".weather").style.display = "none";
    return;
  }

  if (inputBox.value.trim() === "") {
    document.querySelector(".error").style.display = "flex";
    document.querySelector(".weather").style.display = "none";
    return;
  }

  document.querySelector(".city").innerHTML = data.name;
  document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
  document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
  document.querySelector(".wind").innerHTML = data.wind.speed + "&nbspkm/h";
  document.querySelector(".error").style.display = "none";
  document.querySelector(".weather").style.display = "block";

  if (data.weather[0].main == "Clouds") {
    weatherIcon.src = "images/clouds.png";
  } else if (data.weather[0].main == "Clear") {
    weatherIcon.src = "images/clear.png";
  } else if (data.weather[0].main == "Rain") {
    weatherIcon.src = "images/rain.png";
  } else if (data.weather[0].main == "Drizzle") {
    weatherIcon.src = "images/drizzle.png";
  } else if (data.weather[0].main == "Mist") {
    weatherIcon.src = "images/mist.png";
  } else if (data.weather[0].main == "Snow") {
    weatherIcon.src = "images/snow.png";
  }
}

searchBtn.addEventListener("click", () => {
  checkWeather(inputBox.value);
  inputBox.value = "";
});


// 1. Weather API Link--->
// https://api.openweathermap.org/data/2.5/weather?q=sangrur&appid=13a0a7bf9110aed0b9c60e36f804e039&units=metric
