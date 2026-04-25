import { useState } from "react";
import { WiDaySunny } from "react-icons/wi";

function Weather() {
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "7bf191a03d9faee3205364589edb1e69";

  const getWeather = async () => {
    if (!city.trim()) {
      setError("Please enter a city name.");
      setData(null);
      return;
    }

    try {
      setError("");
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const result = await res.json();

      if (res.ok) {
        setData(result);
      } else {
        setError(result.message || "City not found.");
        setData(null);
      }
    } catch (err) {
      setError("Unable to fetch weather. Please try again.");
      setData(null);
    }
  };

  return (
    <div className="weather-container">
      <div className="weather-panel">
        <h1>Weather App</h1>
        <p className="weather-status">
          Search any city to see current temperature, humidity, and wind speed.
        </p>

        <div className="weather-form">
          <input
            className="weather-input"
            placeholder="Enter city"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            aria-label="City name"
          />

          <button className="weather-btn" onClick={getWeather}>
            Search
          </button>
        </div>

        {error && <p className="weather-error">{error}</p>}

        {data && data.main && (
          <div className="weather-card">
            <div className="weather-icon">
              <WiDaySunny size={72} color="#ffb547" />
            </div>
            <h2>
              {data.name}, {data.sys?.country}
            </h2>
            <p>{data.weather[0]?.description}</p>
            <h3>{Math.round(data.main.temp)}°C</h3>

            <div className="weather-details">
              <div className="weather-detail">
                <span>Humidity</span>
                <strong>{data.main.humidity}%</strong>
              </div>
              <div className="weather-detail">
                <span>Wind</span>
                <strong>{Math.round(data.wind.speed)} m/s</strong>
              </div>
              <div className="weather-detail">
                <span>Feels Like</span>
                <strong>{Math.round(data.main.feels_like)}°C</strong>
              </div>
              <div className="weather-detail">
                <span>Pressure</span>
                <strong>{data.main.pressure} hPa</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;