// src/context/SettingsContext.jsx

import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import { WEATHER_DEFAULTS } from "../constants/config";

// ─── CREACIÓN DEL CONTEXT ─────────────────────────────────────
// createContext recibe el valor por defecto.
// Este valor solo se usa si un componente consume el context
// SIN tener un Provider padre — útil para tests y errores claros.
const SettingsContext = createContext(null);

// ─── PROVIDER ─────────────────────────────────────────────────
// El Provider es el componente que "provee" el valor a todos
// sus hijos. Va a vivir en App.jsx envolviendo todo.
export const SettingsProvider = ({ children }) => {
  const [settings, setSettings] = useLocalStorage(
    "weather-settings",
    WEATHER_DEFAULTS
  );

  // Función para actualizar UN setting sin perder los demás
  // Ejemplo: updateSetting("temperatureUnit", "fahrenheit")
  const updateSetting = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  // Helpers semánticos — más legibles que updateSetting genérico
  const toggleTemperatureUnit = () => {
    updateSetting(
      "temperatureUnit",
      settings.temperatureUnit === "celsius" ? "fahrenheit" : "celsius"
    );
  };

  const toggleTheme = () => {
    updateSetting(
      "theme",
      settings.theme === "light" ? "dark" : "light"
    );
  };

  const value = {
    settings,
    updateSetting,
    toggleTemperatureUnit,
    toggleTheme,
    // Helpers de lectura rápida — evitan settings.temperatureUnit
    // en cada componente, más limpio
    isCelsius: settings.temperatureUnit === "celsius",
    isDark:    settings.theme === "dark",
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

// ─── HOOK DE CONSUMO ──────────────────────────────────────────
// ¿Por qué exportar un hook en vez de usar useContext directo?
// 1. Si un componente usa useContext(SettingsContext) fuera del
//    Provider, recibe null silenciosamente — bug difícil de detectar
// 2. Con este hook, lanzamos un error claro que dice exactamente
//    qué está mal
export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error(
      "useSettings debe usarse dentro de <SettingsProvider>. " +
      "Revisa que App.jsx envuelva la app con el Provider."
    );
  }
  return context;
};