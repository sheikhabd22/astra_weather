import React, { useEffect, useMemo, useState } from "react";
import "./styles.css";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";
import { fetchOpenMeteoWeather } from "./services/openMeteo";

const initialWeatherNow = {
  location: "Hyderabad, Telangana",
  temperature: 28,
  feelsLike: 31,
  humidity: 65,
  windSpeed: 12,
  condition: "Partly Cloudy",
  updated: new Date().toLocaleTimeString(),
};

const initialForecast = [
  { day: "Today", date: "Aug 7", temp: 28, min: 18, condition: "Partly Cloudy" },
  { day: "Friday", date: "Aug 8", temp: 30, min: 20, condition: "Sunny" },
  { day: "Saturday", date: "Aug 9", temp: 26, min: 16, condition: "Rainy" },
  { day: "Sunday", date: "Aug 10", temp: 24, min: 14, condition: "Cloudy" },
  { day: "Monday", date: "Aug 11", temp: 27, min: 17, condition: "Sunny" },
  { day: "Tuesday", date: "Aug 12", temp: 29, min: 19, condition: "Partly Cloudy" },
  { day: "Wednesday", date: "Aug 13", temp: 25, min: 15, condition: "Rainy" },
];

function useThemeFromCondition(condition) {
  return useMemo(() => {
    const c = (condition || "").toLowerCase();
    if (c.includes("rain")) return "rainy";
    if (c.includes("cloud")) return "cloudy";
    if (c.includes("sun")) return "sunny";
    return "partly";
  }, [condition]);
}

function App() {
  const [now, setNow] = useState(initialWeatherNow);
  const [days, setDays] = useState(initialForecast);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const theme = useThemeFromCondition(now.condition);

  useEffect(() => {
    const run = async () => {
      try {
        setLoading(true);
        setError(null);
        const { now, forecast } = await fetchOpenMeteoWeather({
          latitude: 17.3850,
          longitude: 78.4867,
          locationLabel: "Hyderabad, Telangana",
        });
        setNow(now);
        setDays(forecast);
      } catch (err) {
        setError(err?.message || "Failed to load weather");
      } finally {
        setLoading(false);
      }
    };
    run();
  }, []);

  return (
    <div className={`app-root theme-${theme}`}>
      <div className="watermark" />

      <header className="header glass-bg">
        <span className="logo">
          <img src="/Astra.png" alt="CBIT Logo" />
        </span>
        <div className="header-content">
          <h1>CBIT Weather Station</h1>
          <p>Real-time Weather Monitoring System</p>
        </div>
      </header>

      <main className="main-content">
        {loading && (
          <div className="skeleton skeleton-banner" />
        )}
        {error && (
          <div className="glass-bg banner-error">{error} (showing placeholder data)</div>
        )}

        <CurrentWeather data={now} />

        <section className="forecast-section glass-bg">
          <div className="section-title">
            <h2>7-Day Forecast</h2>
          </div>
          <ForecastList days={days} />
        </section>
      </main>

      <footer className="footer glass-bg">
        <span>Updated: {now.updated}</span>
      </footer>
    </div>
  );
}

export default App; 