import { useState } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchWeather() {

    if (!city.trim()) {
      setError("Please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    try {

      // Step 1: Find city coordinates

      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );

      if (!geoResponse.ok) {
        throw new Error("Unable to find the city.");
      }

      const geoData = await geoResponse.json();

      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("City not found.");
      }

      const location = geoData.results[0];

      // Step 2: Get weather

      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`
      );

      if (!weatherResponse.ok) {
        throw new Error("Unable to fetch weather data.");
      }

      const weatherData = await weatherResponse.json();

      // Step 3: Store required information

      setWeather({
        city: `${location.name}, ${location.country}`,
        temperature: weatherData.current.temperature_2m,
        humidity: weatherData.current.relative_humidity_2m,
        windSpeed: weatherData.current.wind_speed_10m,
        description: getWeatherDescription(
          weatherData.current.weather_code
        )
      });

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }

  function getWeatherDescription(code) {

    if (code === 0) {
      return "Clear Sky";
    }

    if (code >= 1 && code <= 3) {
      return "Partly Cloudy";
    }

    if (code >= 45 && code <= 48) {
      return "Foggy";
    }

    if (code >= 51 && code <= 67) {
      return "Rain";
    }

    if (code >= 71 && code <= 77) {
      return "Snow";
    }

    if (code >= 80 && code <= 82) {
      return "Rain Showers";
    }

    if (code >= 95) {
      return "Thunderstorm";
    }

    return "Unknown";
  }

  return (
    <div className="app">

      <header>
        <h1>Weather Dashboard</h1>

        <p>
          Get real-time weather information for any city.
        </p>
      </header>

      <SearchBar
        city={city}
        setCity={setCity}
        onSearch={fetchWeather}
      />

      {loading && (
        <div className="status">
          Loading weather data...
        </div>
      )}

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      <WeatherCard weather={weather} />

    </div>
  );
}

export default App;