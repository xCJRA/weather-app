// src/utils/weatherFormatters.js

import { getWeatherInfo } from "../constants/weatherCodes";

// ¿Por qué funciones puras aquí y no en el componente?
// Las funciones puras (misma entrada → misma salida, sin efectos)
// son fáciles de testear. Mañana puedes escribir:
// expect(formatTemperature(20, "celsius")).toBe("20°C")
// Sin montar ningún componente.

export const formatTemperature = (value, unit) => {
  if (value === null || value === undefined) return "--";
  const symbol = unit === "fahrenheit" ? "°F" : "°C";
  return `${Math.round(value)}${symbol}`;
};

export const formatWindSpeed = (value, unit) => {
  if (value === null || value === undefined) return "--";
  const symbol = unit === "mph" ? "mph" : "km/h";
  return `${Math.round(value)} ${symbol}`;
};

export const formatDate = (dateString) => {
  // dateString viene como "2024-01-15" de Open-Meteo
  const date = new Date(dateString + "T00:00:00"); // evita desfase de timezone
  return date.toLocaleDateString("es-MX", {
    weekday: "short",   // "lun"
    month:   "short",   // "ene"
    day:     "numeric", // "15"
  });
};

// Transforma la respuesta cruda de la API en un objeto
// limpio y predecible para los componentes
export const normalizeWeatherData = (rawData, cityName) => {
  const { current, daily, current_units } = rawData;

  return {
    city: cityName,
    updatedAt: new Date().toLocaleTimeString("es-MX", {
      hour:   "2-digit",
      minute: "2-digit",
    }),

    current: {
      temperature:        current.temperature_2m,
      feelsLike:          current.apparent_temperature,
      humidity:           current.relative_humidity_2m,
      windSpeed:          current.wind_speed_10m,
      windDirection:      current.wind_direction_10m,
      precipitation:      current.precipitation,
      pressure:           current.surface_pressure,
      weatherCode:        current.weather_code,
      weatherInfo:        getWeatherInfo(current.weather_code),
      units: {
        temperature: current_units.temperature_2m,
        windSpeed:   current_units.wind_speed_10m,
      },
    },

    // Convertimos los arrays paralelos de Open-Meteo en
    // un array de objetos — mucho más fácil de mapear en JSX
    forecast: daily.time.map((date, index) => ({
      date,
      dateFormatted:  formatDate(date),
      tempMax:        daily.temperature_2m_max[index],
      tempMin:        daily.temperature_2m_min[index],
      weatherCode:    daily.weather_code[index],
      weatherInfo:    getWeatherInfo(daily.weather_code[index]),
      precipitation:  daily.precipitation_sum[index],
      windSpeed:      daily.wind_speed_10m_max[index],
    })),
  };
};