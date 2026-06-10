// src/hooks/useDebounce.js

import { useState, useEffect } from "react";

// El problema que resuelve:
// El usuario escribe "Guadalajara" letra por letra:
// "G" → request, "Gu" → request, "Gua" → request... (8 requests!)
//
// Con debounce:
// El usuario escribe, esperamos 500ms de silencio, ENTONCES hacemos el request
// "Guadalajara" → espera 500ms → 1 solo request
//
// Esto se llama "debounce" y es un patrón clásico de optimización

export const useDebounce = (value, delay = 500) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Programa actualizar el valor después de `delay` ms
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup — ¿por qué es importante?
    // Cada vez que `value` cambia, este useEffect corre de nuevo.
    // La función de cleanup CANCELA el timer anterior.
    // Sin esto: escribes 8 letras = 8 timers corriendo en paralelo.
    // Con esto: cada letra cancela el timer de la anterior.
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
};