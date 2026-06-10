// src/components/WeatherCard/WeatherCard.jsx

import {
  formatTemperature,
  formatWindSpeed,
} from "../../utils/weatherFormatters";
import "./WeatherCard.css";

// Componente "tonto" (dumb component / presentational component)
// Solo recibe props y las muestra. Cero lógica de negocio.
// ¿Por qué importa esto? Porque es fácil de testear:
// render(<WeatherCard data={mockData} />) y verificas el output.

const WeatherCard = ({ data, city, updatedAt, settings, onRefresh }) => {
  const { temperatureUnit, windSpeedUnit } = settings;

  return (
    <div className="weather-card">
      <div className="weather-card__header">
        <div>
          <h2 className="weather-card__city">{city}</h2>
          <p className="weather-card__updated">
            Actualizado: {updatedAt}
          </p>
        </div>
        <button
          className="weather-card__refresh"
          onClick={onRefresh}
          title="Actualizar clima"
        >
          🔄
        </button>
      </div>

      <div className="weather-card__main">
        <span className="weather-card__icon">
          {data.weatherInfo.icon}
        </span>
        <div className="weather-card__temp-block">
          <span className="weather-card__temperature">
            {formatTemperature(data.temperature, temperatureUnit)}
          </span>
          <span className="weather-card__condition">
            {data.weatherInfo.label}
          </span>
          <span className="weather-card__feels-like">
            Sensación: {formatTemperature(data.feelsLike, temperatureUnit)}
          </span>
        </div>
      </div>

      <div className="weather-card__details">
        <div className="weather-card__detail-item">
          <span>💧</span>
          <span>Humedad</span>
          <strong>{data.humidity}%</strong>
        </div>
        <div className="weather-card__detail-item">
          <span>💨</span>
          <span>Viento</span>
          <strong>{formatWindSpeed(data.windSpeed, windSpeedUnit)}</strong>
        </div>
        <div className="weather-card__detail-item">
          <span>🌧️</span>
          <span>Precipitación</span>
          <strong>{data.precipitation} mm</strong>
        </div>
        <div className="weather-card__detail-item">
          <span>🔵</span>
          <span>Presión</span>
          <strong>{data.pressure} hPa</strong>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;