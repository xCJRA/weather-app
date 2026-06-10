// src/App.jsx — versión actualizada

import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SettingsProvider, useSettings } from "./context/SettingsContext";
import Home     from "./pages/Home";
import Settings from "./pages/Settings";

// Componente interno que aplica el tema al DOM
// ¿Por qué separado de App?
// Porque necesita useSettings(), que solo funciona
// DENTRO del SettingsProvider. App es el padre del Provider,
// así que App no puede consumir el context directamente.
const ThemedApp = () => {
  const { settings } = useSettings();

  useEffect(() => {
    // Aplicamos el atributo al <html> — así el CSS
    // [data-theme="dark"] afecta a TODA la página
    document.documentElement.setAttribute(
      "data-theme",
      settings.theme ?? "light"
    );
  }, [settings.theme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"         element={<Home />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </BrowserRouter>
  );
};

function App() {
  return (
    <SettingsProvider>
      <ThemedApp />
    </SettingsProvider>
  );
}

export default App;