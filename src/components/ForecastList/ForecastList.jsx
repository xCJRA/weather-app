// src/components/ForecastList/ForecastList.jsx

import { formatTemperature } from "../../utils/weatherFormatters";
import "./ForecastList.css";

const ForecastList = ({ forecast, settings }) => {
  const { temperatureUnit } = settings;

  return (
    <div className="forecast-list">
      <h3 className="forecast-list__title">Próximos 7 días</h3>
      <div className="forecast-list__grid">
        {forecast.map((day) => (
          <div key={day.date} className="forecast-card">
            <span className="forecast-card__date">
              {day.dateFormatted}
            </span>
            <span className="forecast-card__icon">
              {day.weatherInfo.icon}
            </span>
            <span className="forecast-card__condition">
              {day.weatherInfo.label}
            </span>
            <div className="forecast-card__temps">
              <span className="forecast-card__max">
                {formatTemperature(day.tempMax, temperatureUnit)}
              </span>
              <span className="forecast-card__min">
                {formatTemperature(day.tempMin, temperatureUnit)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastList;