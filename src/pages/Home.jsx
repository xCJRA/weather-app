// src/pages/Home.jsx

import { useEffect } from "react";
import { useWeather }     from "../hooks/useWeather";
import { useSettings }    from "../context/SettingsContext";
import SearchBar          from "../components/SearchBar/SearchBar";
import WeatherCard        from "../components/WeatherCard/WeatherCard";
import ForecastList       from "../components/ForecastList/ForecastList";
import ErrorMessage       from "../components/ErrorMessage/ErrorMessage";
import LoadingSpinner     from "../components/LoadingSpinner/LoadingSpinner";

// La página NO tiene lógica de negocio.
// Solo orquesta: qué hooks usa, qué componentes muestra,
// bajo qué condiciones.

const Home = () => {
  const {
    weatherData, searchResults, recentSearches,
    loading, searchLoading, error,
    fetchCitySuggestions, fetchWeather,
    refreshWeather, lastCity,
  } = useWeather();

  const { settings } = useSettings();

  // Carga la última ciudad al montar la página
  useEffect(() => {
    if (lastCity && !weatherData) {
      fetchWeather(lastCity);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="page-home">
      <SearchBar
        onSearch={fetchCitySuggestions}
        onSelectCity={fetchWeather}
        suggestions={searchResults}
        recentSearches={recentSearches}
        isLoading={searchLoading}
      />

      {error && <ErrorMessage message={error} />}

      {loading && <LoadingSpinner />}

      {weatherData && !loading && (
        <>
          <WeatherCard
            data={weatherData.current}
            city={weatherData.city}
            updatedAt={weatherData.updatedAt}
            settings={settings}
            onRefresh={refreshWeather}
          />
          <ForecastList
            forecast={weatherData.forecast}
            settings={settings}
          />
        </>
      )}

      {!weatherData && !loading && !error && (
        <div className="empty-state">
          <p>🔍 Busca una ciudad para ver el clima</p>
        </div>
      )}
    </div>
  );
};

export default Home;