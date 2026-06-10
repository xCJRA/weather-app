// src/hooks/useWeather.js

import { useState, useCallback } from "react";
import { searchCity } from "../api/geocodingApi";
import { getWeatherByCoords } from "../api/weatherApi";
import { normalizeWeatherData } from "../utils/weatherFormatters";
import { useLocalStorage } from "./useLocalStorage";
import { APP_CONFIG, WEATHER_DEFAULTS } from "../constants/config";

// ¿Por qué useCallback en las funciones del hook?
// Sin useCallback, cada vez que el componente re-renderiza,
// las funciones se recrean con nueva referencia en memoria.
// Si pasas esa función como prop o dependency de useEffect,
// provocas renders infinitos.
// useCallback memoriza la función y solo la recrea si
// cambian sus dependencias.

export const useWeather = () => {
  // ─── ESTADOS ──────────────────────────────────────────────────
  const [weatherData, setWeatherData]   = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading]           = useState(false);
  const [searchLoading, setSearchLoading] = useState(false);
  const [error, setError]               = useState(null);

  // Estados persistentes en localStorage
  const [settings, setSettings] = useLocalStorage(
    "weather-settings",
    WEATHER_DEFAULTS
  );

  const [recentSearches, setRecentSearches] = useLocalStorage(
    "weather-recent",
    []
  );

  const [lastCity, setLastCity] = useLocalStorage(
    "weather-last-city",
    null
  );

  // ─── BUSCAR SUGERENCIAS DE CIUDADES ───────────────────────────
  const fetchCitySuggestions = useCallback(async (query) => {
    // Si el query está vacío, limpia resultados y sal
    if (!query || query.trim().length < 2) {
      setSearchResults([]);
      return;
    }

    setSearchLoading(true);
    setError(null);

    try {
      const cities = await searchCity(query);
      setSearchResults(cities);
    } catch (err) {
      // Distinguimos errores de red de errores de validación
      const message = err.response
        ? "Error al conectar con el servidor de búsqueda"
        : err.message;
      setError(message);
      setSearchResults([]);
    } finally {
      // finally garantiza que loading siempre se apague,
      // tanto si hubo éxito como si hubo error
      setSearchLoading(false);
    }
  }, []);

  // ─── OBTENER CLIMA DE UNA CIUDAD ──────────────────────────────
  const fetchWeather = useCallback(async (city) => {
    // city viene del resultado de geocoding:
    // { name, latitude, longitude, country, admin1 }

    setLoading(true);
    setError(null);
    setSearchResults([]); // cierra el dropdown de búsqueda

    try {
      const rawData = await getWeatherByCoords(
        city.latitude,
        city.longitude,
        settings
      );

      // Construimos el nombre completo: "Guadalajara, Jalisco, MX"
      const cityName = [city.name, city.admin1, city.country_code]
        .filter(Boolean)
        .join(", ");

      const normalized = normalizeWeatherData(rawData, cityName);
      setWeatherData(normalized);

      // Guardamos la última ciudad para recargar al abrir la app
      setLastCity(city);

      // Actualizamos búsquedas recientes (sin duplicados)
      setRecentSearches((prev) => {
        const filtered = prev.filter((c) => c.name !== city.name);
        // Agregamos al inicio y limitamos al máximo configurado
        return [city, ...filtered].slice(0, APP_CONFIG.maxRecentSearches);
      });

    } catch (err) {
      const message = err.response
        ? `Error ${err.response.status}: No se pudo obtener el clima`
        : "Sin conexión. Revisa tu internet.";
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [settings, setLastCity, setRecentSearches]);

  // ─── RECARGAR CLIMA ACTUAL ─────────────────────────────────────
  // Útil para el botón de "actualizar" sin cambiar de ciudad
  const refreshWeather = useCallback(async () => {
    if (lastCity) {
      await fetchWeather(lastCity);
    }
  }, [lastCity, fetchWeather]);

  // ─── ACTUALIZAR CONFIGURACIÓN ─────────────────────────────────
  const updateSettings = useCallback((newSettings) => {
    setSettings((prev) => ({
      ...prev,        // mantén los settings anteriores
      ...newSettings, // sobreescribe solo los que cambiaron
    }));
  }, [setSettings]);

  // ─── LO QUE EXPONE EL HOOK ────────────────────────────────────
  // Principio importante: solo expón lo que los componentes necesitan.
  // Los estados internos como setWeatherData no salen — los componentes
  // no deben poder modificar el estado directamente, solo a través
  // de las funciones que controlas aquí.
  return {
    // Datos
    weatherData,
    searchResults,
    recentSearches,
    settings,
    lastCity,

    // Estados de UI
    loading,
    searchLoading,
    error,

    // Acciones
    fetchCitySuggestions,
    fetchWeather,
    refreshWeather,
    updateSettings,
  };
};