// src/constants/weatherCodes.js

// ¿Por qué aquí y no en el componente?
// Porque esta información es de DOMINIO (del negocio),
// no de presentación. Si mañana usas los códigos en
// una notificación push o en el backend, ya los tienes.

export const WEATHER_CODES = {
  0:  { label: "Despejado",              icon: "☀️" },
  1:  { label: "Mayormente despejado",   icon: "🌤️" },
  2:  { label: "Parcialmente nublado",   icon: "⛅" },
  3:  { label: "Nublado",               icon: "☁️" },
  45: { label: "Niebla",                icon: "🌫️" },
  48: { label: "Niebla con escarcha",   icon: "🌫️" },
  51: { label: "Llovizna ligera",       icon: "🌦️" },
  53: { label: "Llovizna moderada",     icon: "🌦️" },
  55: { label: "Llovizna intensa",      icon: "🌧️" },
  61: { label: "Lluvia ligera",         icon: "🌧️" },
  63: { label: "Lluvia moderada",       icon: "🌧️" },
  65: { label: "Lluvia intensa",        icon: "🌧️" },
  71: { label: "Nieve ligera",          icon: "🌨️" },
  73: { label: "Nieve moderada",        icon: "❄️" },
  75: { label: "Nieve intensa",         icon: "❄️" },
  80: { label: "Chubascos ligeros",     icon: "🌦️" },
  81: { label: "Chubascos moderados",   icon: "🌧️" },
  82: { label: "Chubascos violentos",   icon: "⛈️" },
  95: { label: "Tormenta eléctrica",    icon: "⛈️" },
  99: { label: "Tormenta con granizo",  icon: "⛈️" },
};

// Función helper — la lógica de "qué mostrar" vive en utils,
// pero esta traducción simple la dejamos aquí con los datos
export const getWeatherInfo = (code) => {
  return WEATHER_CODES[code] ?? { label: "Desconocido", icon: "🌡️" };
};