// src/components/SearchBar/SearchBar.jsx

import { useState } from "react";
import { useDebounce } from "../../hooks/useDebounce";
import { useEffect }   from "react";
import "./SearchBar.css";

// ¿Por qué este componente maneja su propio estado del input?
// El texto que el usuario escribe es estado LOCAL del SearchBar.
// No tiene sentido subirlo al hook o al Context — ningún otro
// componente necesita saber qué está escribiendo el usuario.
// Regla: el estado vive en el nivel más bajo posible.

const SearchBar = ({
  onSearch,
  onSelectCity,
  suggestions,
  recentSearches,
  isLoading,
}) => {
  const [query, setQuery]   = useState("");
  const [isOpen, setIsOpen] = useState(false);

  // Conectamos el debounce: query cambia → espera 500ms → dispara
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    onSearch(debouncedQuery);
    setIsOpen(debouncedQuery.length >= 2);
  }, [debouncedQuery, onSearch]);

  const handleSelect = (city) => {
    setQuery(city.name);
    setIsOpen(false);
    onSelectCity(city);
  };

  const handleClear = () => {
    setQuery("");
    setIsOpen(false);
  };

  // Muestra recientes si no hay query, sugerencias si hay query
  const showRecent      = query.length < 2 && recentSearches.length > 0;
  const showSuggestions = isOpen && suggestions.length > 0;

  return (
    <div className="search-bar">
      <div className="search-bar__input-wrapper">
        <span className="search-bar__icon">🔍</span>
        <input
          type="text"
          className="search-bar__input"
          placeholder="Buscar ciudad..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setTimeout(() => setIsOpen(false), 200)}
          // ¿Por qué el setTimeout en onBlur?
          // Sin él, el blur se dispara ANTES de que el click
          // en una sugerencia se procese, cerrando el dropdown
          // antes de que handleSelect pueda ejecutarse.
        />
        {isLoading && <span className="search-bar__spinner">⏳</span>}
        {query && (
          <button
            className="search-bar__clear"
            onClick={handleClear}
          >
            ✕
          </button>
        )}
      </div>

      {(showSuggestions || showRecent) && (
        <ul className="search-bar__dropdown">
          {showRecent && (
            <>
              <li className="search-bar__dropdown-label">
                Búsquedas recientes
              </li>
              {recentSearches.map((city) => (
                <li
                  key={`recent-${city.name}`}
                  className="search-bar__dropdown-item"
                  onMouseDown={() => handleSelect(city)}
                >
                  🕐 {city.name}, {city.country_code}
                </li>
              ))}
            </>
          )}

          {showSuggestions &&
            suggestions.map((city) => (
              <li
                key={`${city.name}-${city.latitude}`}
                className="search-bar__dropdown-item"
                onMouseDown={() => handleSelect(city)}
                // onMouseDown en vez de onClick — ¿por qué?
                // mouseDown se dispara ANTES que blur.
                // onClick se dispara DESPUÉS — cuando el blur
                // ya cerró el dropdown.
              >
                📍 {city.name}
                {city.admin1 && `, ${city.admin1}`}
                {city.country_code && ` · ${city.country_code}`}
              </li>
            ))}
        </ul>
      )}
    </div>
  );
};

export default SearchBar;