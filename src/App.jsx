import React, { useEffect, useState } from "react";
import "./styles.css";
import CurrentWeather from "./components/CurrentWeather";
import ForecastList from "./components/ForecastList";
import { fetchOpenMeteoWeather } from "./services/openMeteo";

// Initial mock data acts as placeholder until live API loads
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

function App() {
  const [now, setNow] = useState(initialWeatherNow);
  const [days, setDays] = useState(initialForecast);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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
    <div className="container">
      {/* Watermark div */}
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
          <div className="glass-bg" style={{ padding: 12, marginBottom: 12 }}>Loading live weather…</div>
        )}
        {error && (
          <div className="glass-bg" style={{ padding: 12, marginBottom: 12, color: "#ff6b6b" }}>
            {error} (showing placeholder data)
          </div>
        )}
        <CurrentWeather data={now} />
        <section className="forecast-section glass-bg">
          <h2>7-Day Forecast</h2>
          <div className="forecast-carousel">
            <ForecastList days={days} />
          </div>
        </section>
      </main>

      <footer className="footer glass-bg">
        <span>Updated: {now.updated}</span>
      </footer>
    </div>
  );
}

export default App;
