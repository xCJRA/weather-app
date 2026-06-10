// src/hooks/useLocalStorage.js

import { useState, useEffect } from "react";

// ¿Por qué este hook existe?
// localStorage.getItem/setItem funciona, pero tiene problemas:
// 1. No es reactivo — si guardas algo, React no se entera
// 2. Código repetitivo en cada componente que lo usa
// 3. No maneja errores (localStorage puede estar bloqueado)
//
// Este hook hace que localStorage se comporte como useState:
// const [valor, setValor] = useLocalStorage("clave", valorInicial)
// Cuando llamas setValor, React re-renderiza Y guarda en localStorage

export const useLocalStorage = (key, initialValue) => {
  // Inicialización lazy con función — ¿por qué?
  // Si pasas el valor directamente a useState, React lo evalúa
  // en CADA render aunque solo lo use en el primero.
  // Con función, solo se ejecuta UNA vez al montar.
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = localStorage.getItem(key);
      // Si existe en localStorage, úsalo. Si no, usa el inicial.
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      // localStorage puede fallar en modo incógnito o con
      // configuraciones de privacidad estrictas
      console.warn(`[useLocalStorage] Error al leer "${key}":`, error);
      return initialValue;
    }
  });

  // Función que actualiza estado Y localStorage al mismo tiempo
  const setValue = (value) => {
    try {
      // Permite pasar una función igual que useState:
      // setValue(prev => prev + 1)
      const valueToStore =
        value instanceof Function ? value(storedValue) : value;

      setStoredValue(valueToStore);
      localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`[useLocalStorage] Error al guardar "${key}":`, error);
    }
  };

  // Función para eliminar la clave completamente
  const removeValue = () => {
    try {
      setStoredValue(initialValue);
      localStorage.removeItem(key);
    } catch (error) {
      console.warn(`[useLocalStorage] Error al eliminar "${key}":`, error);
    }
  };

  return [storedValue, setValue, removeValue];
};