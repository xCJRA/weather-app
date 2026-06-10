// src/api/weatherApi.js

import { weatherClient } from "./axiosClient";
import { WEATHER_DEFAULTS } from "../constants/config";

// Parámetros que pedimos para el clima ACTUAL
const CURRENT_PARAMS = [
  "temperature_2m",           // temperatura en superficie
  "relative_humidity_2m",     // humedad relativa %
  "apparent_temperature",     // temperatura sensación térmica
  "weather_code",             // código WMO del clima
  "wind_speed_10m",           // velocidad del viento
  "wind_direction_10m",       // dirección del viento en grados
  "precipitation",            // precipitación última hora (mm)
  "surface_pressure",         // presión atmosférica
].join(",");

// Parámetros para el pronóstico DIARIO
const DAILY_PARAMS = [
  "temperature_2m_max",       // temperatura máxima del día
  "temperature_2m_min",       // temperatura mínima del día
  "weather_code",             // clima predominante del día
  "precipitation_sum",        // lluvia total del día (mm)
  "wind_speed_10m_max",       // viento máximo del día
].join(",");

export const getWeatherByCoords = async (lat, lon, settings = {}) => {
  // Mezclamos la configuración por defecto con la del usuario
  // Esto es el patrón "options with defaults", muy común en JS
  const {
    temperatureUnit = WEATHER_DEFAULTS.temperatureUnit,
    windSpeedUnit   = WEATHER_DEFAULTS.windSpeedUnit,
    timezone        = "auto", // "auto" deja que Open-Meteo detecte la zona
    forecastDays    = 7,
  } = settings;

  const response = await weatherClient.get("/forecast", {
    params: {
      latitude:         lat,
      longitude:        lon,
      current:          CURRENT_PARAMS,
      daily:            DAILY_PARAMS,
      temperature_unit: temperatureUnit,
      wind_speed_unit:  windSpeedUnit,
      timezone,
      forecast_days:    forecastDays,
      format:           "json",
    },
  });

  // Devolvemos los datos crudos de la API.
  // La transformación/formateo ocurrirá en utils/,
  // NO aquí. Esta función solo tiene una responsabilidad:
  // obtener los datos.
  return response.data;
};