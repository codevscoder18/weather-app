import React, { useEffect, useRef, useState } from "react";
import "./Weather.css";
import search_icon from "../assets/search.png";
import clear_img from "../assets/clear.png";
import cloud_img from "../assets/cloud.png";
import drizzle_img from "../assets/drizzle.png";
import humidity_img from "../assets/humidity.png";
import rain_img from "../assets/rain.png";
import snow_img from "../assets/snow.png";
import wind_img from "../assets/wind.png";

function Weather() {
  const inputRef = useRef();
  const [weatherData, setWeatherData] = useState(false);

  const allIcons = {
    "01d": clear_img,
    "01n": clear_img,
    "02d": cloud_img,
    "02n": cloud_img,
    "03d": cloud_img,
    "03n": cloud_img,
    "04d": drizzle_img,
    "04n": drizzle_img,
    "09d": rain_img,
    "09n": rain_img,
    "10d": rain_img,
    "10n": rain_img,
    "13d": rain_img,
    "13n": rain_img,
  };

  const search = async (city) => {
    if (city === "") {
      alert("Enter City name");
      return;
    }
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;

      const res = await fetch(url);
      const data = await res.json();
      console.log(data);
      const icon = allIcons[data.weather[0].icon] || clear_img;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temp: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    search("saharanpur");
  }, []);

  return (
    <div className="weather">
      <div className="search-bar">
        <input ref={inputRef} type="text" placeholder="Search" />
        <img
          src={search_icon}
          alt=""
          onClick={() => search(inputRef.current.value)}
        />
      </div>
      <img src={weatherData.icon} alt="" className="weather-icon" />
      <p className="temp">{weatherData.temp}°C</p>
      <p className="location">{weatherData.location}</p>
      <div className="weather-data">
        <div className="col">
          <img src={humidity_img} alt="" />
          <div>
            <p>{weatherData.humidity}</p>
            <span>humidity</span>
          </div>
        </div>
        <div className="col">
          <img src={wind_img} alt="" />
          <div>
            <p>{weatherData.windSpeed}</p>
            <span>Wind Speed</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Weather;
