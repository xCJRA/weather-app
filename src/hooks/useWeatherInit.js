// src/hooks/useWeatherInit.js

import { useEffect } from "react";

// ¿Por qué separar la inicialización?
// useWeather maneja acciones del usuario (buscar, seleccionar).
// La inicialización es un evento del sistema (app montada).
// Son responsabilidades distintas → hooks distintos.
//
// Además, este hook lo puedes usar en App.jsx para que
// al abrir la app cargue la última ciudad automáticamente.

export const useWeatherInit = (fetchWeather, lastCity) => {
  useEffect(() => {
    // Solo carga si hay una ciudad guardada de sesiones anteriores
    if (lastCity) {
      fetchWeather(lastCity);
    }
    // El array vacío [] significa "solo al montar el componente"
    // Es el equivalente de componentDidMount en clases
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); 
  // Nota: dejamos el eslint-disable porque intencionalmente
  // queremos que esto corra SOLO al montar, no cada vez que
  // fetchWeather o lastCity cambien.
};