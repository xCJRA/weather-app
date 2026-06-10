// src/constants/config.js

// ¿Por qué un archivo de constantes?
// Si mañana cambias la URL base, lo cambias en UN solo lugar
// y toda la app se actualiza. Sin este archivo, buscarías
// la URL hardcodeada en 10 archivos distintos.

export const API_CONFIG = {
  baseUrl: import.meta.env.VITE_API_BASE_URL,
  geocodingUrl: import.meta.env.VITE_GEOCODING_URL,
};

export const WEATHER_DEFAULTS = {
  temperatureUnit: "celsius",   // o "fahrenheit"
  windSpeedUnit: "kmh",         // o "mph"
  language: "es",               // para nombres de ciudades
};

export const APP_CONFIG = {
  name: import.meta.env.VITE_APP_NAME,
  maxRecentSearches: 5,         // cuántas búsquedas recientes guardar
};