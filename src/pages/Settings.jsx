// src/pages/Settings.jsx

import { useNavigate } from "react-router-dom";
import { useSettings } from "../context/SettingsContext";

const Settings = () => {
  const navigate  = useNavigate();
  const {
    settings,
    updateSetting,
    toggleTemperatureUnit,
    toggleTheme,
    isCelsius,
    isDark,
  } = useSettings();

  return (
    <div className="page-settings">
      <div className="settings-header">
        <button onClick={() => navigate(-1)}>← Regresar</button>
        <h2>Configuración</h2>
      </div>

      <div className="settings-group">
        <h3>Unidades</h3>

        <div className="settings-item">
          <label>Temperatura</label>
          <div className="toggle-group">
            <button
              className={isCelsius ? "active" : ""}
              onClick={() => updateSetting("temperatureUnit", "celsius")}
            >
              °C
            </button>
            <button
              className={!isCelsius ? "active" : ""}
              onClick={() => updateSetting("temperatureUnit", "fahrenheit")}
            >
              °F
            </button>
          </div>
        </div>

        <div className="settings-item">
          <label>Velocidad del viento</label>
          <div className="toggle-group">
            <button
              className={settings.windSpeedUnit === "kmh" ? "active" : ""}
              onClick={() => updateSetting("windSpeedUnit", "kmh")}
            >
              km/h
            </button>
            <button
              className={settings.windSpeedUnit === "mph" ? "active" : ""}
              onClick={() => updateSetting("windSpeedUnit", "mph")}
            >
              mph
            </button>
          </div>
        </div>
      </div>

      <div className="settings-group">
        <h3>Apariencia</h3>
        <div className="settings-item">
          <label>Tema</label>
          <button onClick={toggleTheme}>
            {isDark ? "🌙 Oscuro" : "☀️ Claro"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;