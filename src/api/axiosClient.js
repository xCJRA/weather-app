// src/api/axiosClient.js

import axios from "axios";
import { API_CONFIG } from "../constants/config";

// ¿Por qué crear una instancia y no usar axios directamente?
// axios.get("url") funciona, pero si mañana necesitas:
//   - Agregar un token de autenticación a TODOS los requests
//   - Manejar errores globalmente (ej: redirigir si hay 401)
//   - Cambiar la baseURL para apuntar a tu backend
// Con una instancia lo haces en UN lugar. Sin ella, 
// lo buscas en cada archivo.

export const weatherClient = axios.create({
  baseURL: API_CONFIG.baseUrl,
  timeout: 10000, // 10 segundos — si la API no responde, falla limpio
  headers: {
    "Content-Type": "application/json",
  },
});

export const geocodingClient = axios.create({
  baseURL: API_CONFIG.geocodingUrl,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// ─── INTERCEPTORES ────────────────────────────────────────────────
// Los interceptores son middleware para tus requests/responses.
// Se ejecutan ANTES de que el request salga, o ANTES de que
// la respuesta llegue a tu código.

// Interceptor de REQUEST — se ejecuta antes de cada llamada
weatherClient.interceptors.request.use(
  (config) => {
    // Aquí en el futuro agregarás:
    // const token = localStorage.getItem("token");
    // if (token) config.headers.Authorization = `Bearer ${token}`;
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor de RESPONSE — se ejecuta antes de llegar a tu código
weatherClient.interceptors.response.use(
  (response) => response, // si todo va bien, pasa normal
  (error) => {
    // Aquí centralizas el manejo de errores HTTP
    // En el futuro: if (error.response?.status === 401) logout()
    const message = error.response?.data?.message || "Error de conexión";
    console.error(`[API Error] ${message}`);
    return Promise.reject(error);
  }
);