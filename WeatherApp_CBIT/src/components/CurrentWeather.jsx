import React from "react";

function getWeatherIcon(condition) {
  switch (condition) {
    case "Sunny":
      return "☀️";
    case "Rainy":
      return "🌧️";
    case "Cloudy":
      return "☁️";
    case "Partly Cloudy":
      return "⛅";
    default:
      return "🌤️";
  }
}

function Stat({ label, value, emoji, aria }) {
  return (
    <div className="stat-block">
      <span className="label">
        <span className="weather-icon" role="img" aria-label={aria}>
          {emoji}
        </span>
        {label}
      </span>
      <span className="stat-value">{value}</span>
    </div>
  );
}

function CurrentWeather({ data }) {
  return (
    <section className="current-weather glass-panel">
      <div className="weather-main-left">
        <span className="weather-bigicon">{getWeatherIcon(data.condition)}</span>
        <div className="main-info">
          <h3 className="city">{data.location}</h3>
          <div className="temp-details">
            <span className="temp">{data.temperature}°C</span>
            <span className="condition">{data.condition}</span>
          </div>
        </div>
      </div>
      <div className="weather-stats">
        <Stat label="Feels Like" value={`${data.feelsLike}°C`} emoji="🌡️" aria="Thermometer" />
        <Stat label="Humidity" value={`${data.humidity}%`} emoji="💧" aria="Humidity" />
        <Stat label="Wind" value={`${data.windSpeed} km/h`} emoji="💨" aria="Wind" />
      </div>
    </section>
  );
}

export default CurrentWeather; 