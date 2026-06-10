# 🌤️ Weather App

> Aplicación web de consulta del clima construida con **React + Vite**, consumiendo la API pública de [Open-Meteo](https://open-meteo.com/). Diseñada con buenas prácticas de arquitectura frontend y pensada para escalar a un backend en el futuro.

![React](https://img.shields.io/badge/React-18-61dafb?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5-646cff?style=flat-square&logo=vite)
![Axios](https://img.shields.io/badge/Axios-1.x-5a29e4?style=flat-square)
![Open-Meteo](https://img.shields.io/badge/Open--Meteo-API-00b4d8?style=flat-square)
![CSS Variables](https://img.shields.io/badge/CSS-Variables-1572b6?style=flat-square&logo=css3)

---

## 📋 Tabla de Contenido

- [Demo](#-demo)
- [Características](#-características)
- [Stack Tecnológico](#-stack-tecnológico)
- [Arquitectura](#-arquitectura)
- [Instalación](#-instalación)
- [Variables de Entorno](#-variables-de-entorno)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Conceptos Clave](#-conceptos-clave)
- [Scripts Disponibles](#-scripts-disponibles)
- [Roadmap](#-roadmap)

---

## 🚀 Demo

> Busca cualquier ciudad del mundo, consulta el clima actual y el pronóstico de 7 días.

- 🔍 Búsqueda de ciudades con autocompletado
- 🌡️ Temperatura actual y sensación térmica
- 📅 Pronóstico extendido de 7 días
- ⚙️ Configurable: °C/°F, km/h o mph, tema claro/oscuro
- 💾 Recuerda tu última ciudad y búsquedas recientes

---

## ✨ Características

| Característica | Descripción |
|---|---|
| 🔍 **Búsqueda con debounce** | Espera 500ms antes de buscar, evitando requests innecesarios |
| 🌍 **Cobertura global** | Funciona con cualquier ciudad del mundo |
| 🌙 **Tema oscuro/claro** | Cambia en tiempo real con CSS Variables |
| 💾 **Persistencia local** | Guarda preferencias y última ciudad en localStorage |
| 📱 **Responsive** | Adaptado para móvil y desktop |
| ⚡ **Sin API key** | Usa Open-Meteo, completamente gratuito |

---

## 🛠️ Stack Tecnológico

| Tecnología | Versión | Rol |
|---|---|---|
| **React** | 18 | Framework UI |
| **Vite** | 5 | Bundler y dev server |
| **Axios** | 1.x | Cliente HTTP con interceptores |
| **React Router DOM** | 6 | Navegación SPA |
| **Open-Meteo** | — | API de clima (gratuita, sin key) |
| **CSS Variables** | — | Sistema de diseño y temas |

---

## 🏗️ Arquitectura

La app está diseñada siguiendo el **Principio de Responsabilidad Única**: cada capa tiene exactamente una razón para cambiar.

```
Usuario
  │
  ▼
components/     ← Solo pintan datos (presentacionales)
  │
  ▼
hooks/          ← Solo lógica React (useWeather, useDebounce...)
  │
  ▼
api/            ← Solo habla con el exterior (único punto de cambio al migrar a backend)
  │
  ▼
Open-Meteo API
```

> **Escalabilidad:** Para migrar a un backend propio, solo se modifica la carpeta `api/` y la variable de entorno `VITE_API_BASE_URL`. El resto de la app no se entera.

---

## 💻 Instalación

### Prerequisitos

- Node.js `>= 18`
- npm `>= 9`

### Pasos

```bash
# 1. Clonar el repositorio
git clone https://github.com/xCJRA/weather-app.git

# 2. Entrar al proyecto
cd weather-app

# 3. Instalar dependencias
npm install

# 4. Configurar variables de entorno
cp .env.example .env

# 5. Arrancar el servidor de desarrollo
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173) en tu navegador.

---

## 🔐 Variables de Entorno

Copia `.env.example` a `.env` y completa los valores:

```bash
# URL base de la API del clima
VITE_API_BASE_URL=https://api.open-meteo.com/v1

# URL base de la API de geocoding (búsqueda de ciudades)
VITE_GEOCODING_URL=https://geocoding-api.open-meteo.com/v1

# Nombre de la app
VITE_APP_NAME=WeatherApp
```

> ⚠️ **Nunca subas el archivo `.env` a git.** Ya está incluido en `.gitignore`.  
> ✅ Sí se sube `.env.example` como referencia para otros desarrolladores.

---

## 📁 Estructura del Proyecto

```
weather-app/
│
├── public/
│
├── src/
│   ├── api/                        # Comunicación con APIs externas
│   │   ├── axiosClient.js          # Instancias Axios + interceptores
│   │   ├── geocodingApi.js         # Búsqueda de ciudades → coordenadas
│   │   └── weatherApi.js           # Clima actual + pronóstico
│   │
│   ├── constants/                  # Valores fijos de configuración
│   │   ├── config.js               # URLs y defaults desde .env
│   │   └── weatherCodes.js         # Códigos WMO → texto + emoji
│   │
│   ├── utils/                      # Funciones puras de transformación
│   │   └── weatherFormatters.js    # Formateo de temperatura, viento, fechas
│   │
│   ├── hooks/                      # Lógica React reutilizable
│   │   ├── useLocalStorage.js      # Estado persistente reactivo
│   │   ├── useDebounce.js          # Retraso de búsqueda al escribir
│   │   ├── useWeather.js           # Lógica principal de la app
│   │   └── useWeatherInit.js       # Carga automática al abrir la app
│   │
│   ├── context/                    # Estado global
│   │   └── SettingsContext.jsx     # Tema, unidades de temperatura y viento
│   │
│   ├── components/                 # Componentes presentacionales
│   │   ├── SearchBar/
│   │   ├── WeatherCard/
│   │   ├── ForecastList/
│   │   ├── LoadingSpinner/
│   │   └── ErrorMessage/
│   │
│   ├── pages/                      # Vistas principales (orquestadoras)
│   │   ├── Home.jsx
│   │   └── Settings.jsx
│   │
│   ├── App.jsx                     # Raíz: Provider + Router + ThemedApp
│   └── main.jsx
│
├── .env                            # Variables locales (no se sube a git)
├── .env.example                    # Template de variables (sí se sube)
├── .gitignore
├── package.json
└── vite.config.js
```

---

## 🧠 Conceptos Clave

### Custom Hooks
Separan la lógica de la presentación. `useWeather` maneja todo el estado de datos; los componentes solo reciben props y renderizan.

### Debounce
`useDebounce` espera 500ms después de que el usuario deja de escribir antes de ejecutar la búsqueda, reduciendo requests innecesarios a la API.

### CSS Variables + Tema dinámico
React escribe `data-theme="dark"` en el elemento `<html>`. El CSS sobreescribe las variables de `:root` automáticamente, sin lógica adicional en JSX.

```css
:root              { --color-bg: #f0f4f8; }   /* tema claro */
[data-theme="dark"]{ --color-bg: #0f172a; }   /* tema oscuro */
```

### Capa API desacoplada
Todos los requests viven en `src/api/`. Para migrar a un backend propio:
1. Cambiar `VITE_API_BASE_URL` en `.env`
2. Agregar el token al interceptor de Axios
3. Listo — los componentes y hooks no cambian

---

## 📜 Scripts Disponibles

```bash
npm run dev      # Servidor de desarrollo en localhost:5173
npm run build    # Build de producción en /dist
npm run preview  # Preview del build de producción
npm run lint     # Linter con ESLint
```

---

## 🗺️ Roadmap

### Fase actual — Frontend
- [x] Búsqueda de ciudades con geocoding
- [x] Clima actual y pronóstico de 7 días
- [x] Tema claro/oscuro
- [x] Configuración de unidades (°C/°F, km/h/mph)
- [x] Búsquedas recientes con localStorage
- [x] Diseño responsive

### Siguiente fase — Backend
- [ ] API propia con Node.js + Express
- [ ] Base de datos PostgreSQL
- [ ] Autenticación con JWT
- [ ] Ciudades favoritas por usuario
- [ ] Caché de respuestas con Redis
- [ ] Deploy en producción

---

## 📡 API utilizada

| Endpoint | Descripción |
|---|---|
| `GET /v1/forecast` | Clima actual y pronóstico por coordenadas |
| `GET /v1/search` | Búsqueda de ciudades (geocoding) |

Documentación oficial: [open-meteo.com/en/docs](https://open-meteo.com/en/docs)