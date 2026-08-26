function WeatherCard({ weather }) {
  if (!weather) {
    return null;
  }

  return (
    <div className="weather-card">

      <h2>{weather.city}</h2>

      <div className="temperature">
        {weather.temperature}°C
      </div>

      <p className="weather-description">
        {weather.description}
      </p>

      <div className="weather-details">

        <div>
          <span>Humidity</span>
          <strong>{weather.humidity}%</strong>
        </div>

        <div>
          <span>Wind Speed</span>
          <strong>{weather.windSpeed} km/h</strong>
        </div>

      </div>

    </div>
  );
}

export default WeatherCard;