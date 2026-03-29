import React from 'react';
import './WeatherDetails.css';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function getWeatherEmoji(id) {
  if (id >= 200 && id < 300) return '⛈️';
  if (id >= 300 && id < 400) return '🌦️';
  if (id >= 500 && id < 600) return '🌧️';
  if (id >= 600 && id < 700) return '❄️';
  if (id >= 700 && id < 800) return '🌫️';
  if (id === 800) return '☀️';
  if (id === 801) return '🌤️';
  if (id <= 804) return '☁️';
  return '🌡️';
}

function getUVLevel(uv) {
  if (uv <= 2) return { label: 'Low', color: '#22c55e' };
  if (uv <= 5) return { label: 'Moderate', color: '#fbbf24' };
  if (uv <= 7) return { label: 'High', color: '#f97316' };
  return { label: 'Very High', color: '#ef4444' };
}

function WeatherDetails({ data, forecast }) {
  const { main, visibility, wind, sys } = data;

  // Pressure gauge percent (900–1080 hPa range)
  const pressurePct = Math.round(((main.pressure - 900) / 180) * 100);
  const visibilityKm = visibility ? (visibility / 1000).toFixed(1) : 'N/A';

  return (
    <aside className="weather-details">
      {/* Extra details grid */}
      <div className="details-grid">
        <DetailTile icon="🌡️" label="Pressure">
          <span className="tile-value">{main.pressure} <span className="tile-unit">hPa</span></span>
          <div className="mini-bar">
            <div className="mini-bar__fill" style={{ width: `${pressurePct}%` }} />
          </div>
        </DetailTile>

        <DetailTile icon="👁️" label="Visibility">
          <span className="tile-value">{visibilityKm} <span className="tile-unit">km</span></span>
          <div className="mini-bar">
            <div className="mini-bar__fill vis" style={{ width: `${Math.min((visibility / 10000) * 100, 100)}%` }} />
          </div>
        </DetailTile>

        <DetailTile icon="💧" label="Humidity">
          <span className="tile-value">{main.humidity}<span className="tile-unit">%</span></span>
          <div className="mini-bar">
            <div className="mini-bar__fill hum" style={{ width: `${main.humidity}%` }} />
          </div>
        </DetailTile>

        <DetailTile icon="🌬️" label="Wind Gust">
          <span className="tile-value">
            {wind.gust ? `${Math.round(wind.gust * 3.6)}` : '—'}
            {wind.gust && <span className="tile-unit"> km/h</span>}
          </span>
          {!wind.gust && <span className="tile-sub">No gust data</span>}
        </DetailTile>
      </div>

      {/* 5-day forecast */}
      {forecast && forecast.length > 0 && (
        <div className="forecast-section">
          <h3 className="section-title">5-Day Forecast</h3>
          <div className="forecast-row">
            {forecast.map((item) => {
              const day = DAYS[new Date(item.dt * 1000).getUTCDay()];
              const emoji = getWeatherEmoji(item.weather[0].id);
              return (
                <div key={item.dt} className="forecast-item">
                  <span className="fc-day">{day}</span>
                  <span className="fc-icon">{emoji}</span>
                  <span className="fc-temp-high">{Math.round(item.main.temp_max)}°</span>
                  <span className="fc-temp-low">{Math.round(item.main.temp_min)}°</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pressure description */}
      <div className="pressure-note">
        <span className={`pressure-indicator ${main.pressure > 1013 ? 'high' : 'low'}`}>
          {main.pressure > 1013 ? '↑ High pressure — fair weather likely' : '↓ Low pressure — unsettled weather possible'}
        </span>
      </div>
    </aside>
  );
}

function DetailTile({ icon, label, children }) {
  return (
    <div className="detail-tile">
      <div className="tile-header">
        <span className="tile-icon">{icon}</span>
        <span className="tile-label">{label}</span>
      </div>
      {children}
    </div>
  );
}

export default WeatherDetails;
