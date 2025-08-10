# CBIT Weather Station WebApp

Modern weather dashboard built with React + Vite. Live data via Open‑Meteo (no API key), glassmorphic UI, animated 7‑day forecast carousel, and weather‑based dynamic backgrounds.

## Run

1. Open terminal in `WeatherApp_CBIT`
2. Install: `npm install`
3. Start dev: `npm run dev`
4. Open the printed URL (usually `http://localhost:5173`)

## Change Location

Edit `src/App.jsx` → update `latitude` and `longitude` in the `fetchOpenMeteoWeather` call.

## Files

- `src/App.jsx`: main UI, loading/error states, theme background
- `src/services/openMeteo.js`: fetch + normalize data
- `src/components/*`: UI components
- `src/index.css` and `src/styles.css`: global + component styles

## API

- Uses [Open‑Meteo](https://open-meteo.com/) (free, no key). Replace with your API by mapping to:
  - Current: `location, temperature, feelsLike, humidity, windSpeed, condition, updated`
  - Forecast: `[ { day, date, temp, min, condition } ]` 