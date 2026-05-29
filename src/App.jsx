import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState('');
  const [data, setData] = useState();
  const [error, setError] = useState('');

  const apiURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=13a0a7bf9110aed0b9c60e36f804e039&units=metric`;

  const handleInput = (e) => {
    setCity(e.target.value);
  };

  const checkWeather = async () => {
    const response = await fetch(apiURL);
    const data = await response.json();
    setData(data);
  
  if(city == ""){
    setError('Enter city name first!')
  } else if(data.cod === '404'){
    setError('Please enter valid city!')
  } else{
    setError('')
  }
    setCity('')
  };

  const weatherIcons = {
    Clouds: "/images/clouds.png",
    Clear: "/images/clear.png",
    Rain: "/images/rain.png",
    Drizzle: "/images/drizzle.png",
    Snow: "/images/snow.png",
    Mist: "/images/mist.png",
    Fog: "/images/mist.png",
    Haze: "/images/mist.png",
  }

  return (
    <>
      <div className="card">
        <div className="search">
          <input id="input" type="text" value={city} placeholder="Enter city name" onChange={handleInput}/>
          <button onClick={checkWeather}><img src="images/search.png" alt=""/></button>
        </div> 
        {
         error ?
         <div className="error">
           <p>{error}</p>
         </div> : ""
        }
        {
          data && data.weather ? 
          <div className="weather">
          <img src={weatherIcons[data.weather[0].main]} className="weather-icon" alt=""/>
          <h1 className="temp">{Math.round(data.main.temp)}°c</h1>
          <h2 className="city">{data.name}</h2>
          <div className="details">
            <div className="col">
              <img src="/images/humidity.png" alt=""/>
              <div>
                <p className="humidity">{data.main.humidity}%</p>
                <p>Humidity</p>
              </div>
            </div>
            <div className="col">
              <img src="/images/wind.png" alt="" />
              <div>
                <p className="wind">{data.wind.speed} km/h</p>
                <p>Wind Speed</p>
              </div>
            </div>
          </div>
          </div> : ''
        }
      </div>
    </>
  );
}

export default App;
