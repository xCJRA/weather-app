// src/api/geocodingApi.js

import { geocodingClient } from "./axiosClient";

// ¿Por qué separar geocoding de weather?
// Son responsabilidades distintas. Mañana podrías cambiar
// el proveedor de geocoding (ej: Google Maps API) sin
// tocar nada del clima.

export const searchCity = async (cityName) => {
  // Validación temprana — no gastes un request si el input está vacío
  if (!cityName || cityName.trim().length < 2) {
    throw new Error("Escribe al menos 2 caracteres para buscar");
  }

  const response = await geocodingClient.get("/search", {
    params: {
      name: cityName.trim(),
      count: 5,          // máximo 5 resultados
      language: "es",    // nombres en español
      format: "json",
    },
  });

  // Open-Meteo devuelve { results: [...] } o { results: undefined }
  // si no encuentra nada. Normalizamos aquí para que el hook
  // siempre reciba un array, nunca undefined.
  return response.data.results ?? [];
};

// Esta función la usaremos para autocompletar:
// el usuario escribe "Guad" y ve ["Guadalajara", "Guadalupe"...]