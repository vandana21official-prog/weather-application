import {
  Sun,
  Cloud,
  CloudSun,
  CloudRain,
  CloudLightning,
  Snowflake,
  CloudFog,
  Droplets,
  Wind
} from "lucide-react";

function WeatherCard({ weather }) {

  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "Clear":
        return <Sun size={90} color="#EAB308" />;

      case "Clouds":
        return <CloudSun size={90} color="#94A3B8" />;

      case "Rain":
      case "Drizzle":
        return <CloudRain size={90} color="#3B82F6" />;

      case "Thunderstorm":
        return <CloudLightning size={90} color="#8B5CF6" />;

      case "Snow":
        return <Snowflake size={90} color="#60A5FA" />;

      case "Mist":
      case "Fog":
      case "Haze":
        return <CloudFog size={90} color="#94A3B8" />;

      default:
        return <Cloud size={90} />;
    }
  };

  return (
    <div className="weather-card">

      <h2>
        {weather.name}, {weather.sys.country}
      </h2>

      <div className="weather-icon">
        {getWeatherIcon(weather.weather[0].main)}
      </div>

      <h1 className="temperature">
        {Math.round(weather.main.temp)}°C
      </h1>

      <p className="condition">
        {weather.weather[0].description}
      </p>

      <div className="weather-details">

        <div className="detail-card">
          <Droplets size={30} color="#21854D" />
          <p>Humidity</p>
          <h3>{weather.main.humidity}%</h3>
        </div>

        <div className="detail-card">
          <Wind size={30} color="#21854D" />
          <p>Wind Speed</p>
          <h3>
            {(weather.wind.speed * 3.6).toFixed(1)} km/h
          </h3>
        </div>

      </div>
    </div>
  );
}

export default WeatherCard;