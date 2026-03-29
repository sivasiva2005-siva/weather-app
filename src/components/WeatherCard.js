import React from 'react';
import './WeatherCard.css';

// Map weather condition IDs to emoji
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

function getWindDirection(deg) {
  const dirs = ['N','NE','E','SE','S','SW','W','NW'];
  return dirs[Math.round(deg / 45) % 8];
}

function formatTime(unix, tz) {
  return new Date((unix + tz) * 1000).toUTCString().slice(-12, -4);
}

function WeatherCard({ data }) {
  const {
    name, sys, main, weather, wind, clouds, visibility, timezone
  } = data;

  const condition = weather[0];
  const emoji = getWeatherEmoji(condition.id);
  const feelsLikeDiff = Math.round(main.feels_like - main.temp);

  return (
    <article className="weather-card" aria-label={`Current weather in ${name}`}>
      {/* Location */}
      <div className="wc-location">
        <span className="wc-pin">📍</span>
        <div>
          <h2 className="wc-city">{name}</h2>
          <p className="wc-country">{sys.country}</p>
        </div>
      </div>

      {/* Main temp */}
      <div className="wc-main">
        <span className="wc-emoji" aria-hidden="true">{emoji}</span>
        <div className="wc-temp-block">
          <span className="wc-temp">{Math.round(main.temp)}</span>
          <span className="wc-unit">°C</span>
        </div>
      </div>

      <p className="wc-description">{condition.description}</p>

      {/* Feels like */}
      <p className="wc-feels">
        Feels like <strong>{Math.round(main.feels_like)}°C</strong>
        <span className={`feels-badge ${feelsLikeDiff <= -3 ? 'cold' : feelsLikeDiff >= 3 ? 'hot' : 'neutral'}`}>
          {feelsLikeDiff > 0 ? `+${feelsLikeDiff}` : feelsLikeDiff}
        </span>
      </p>

      {/* Min / Max */}
      <div className="wc-minmax">
        <span className="minmax-item">
          <span className="minmax-icon">↑</span>
          {Math.round(main.temp_max)}°
        </span>
        <span className="minmax-divider" />
        <span className="minmax-item">
          <span className="minmax-icon down">↓</span>
          {Math.round(main.temp_min)}°
        </span>
      </div>

      {/* Quick stats row */}
      <div className="wc-stats">
        <div className="stat">
          <span className="stat-icon">💧</span>
          <span className="stat-val">{main.humidity}%</span>
          <span className="stat-label">Humidity</span>
        </div>
        <div className="stat">
          <span className="stat-icon">💨</span>
          <span className="stat-val">{Math.round(wind.speed * 3.6)} km/h</span>
          <span className="stat-label">{getWindDirection(wind.deg)} Wind</span>
        </div>
        <div className="stat">
          <span className="stat-icon">☁️</span>
          <span className="stat-val">{clouds.all}%</span>
          <span className="stat-label">Clouds</span>
        </div>
      </div>

      {/* Sunrise / Sunset */}
      <div className="wc-sun">
        <div className="sun-item">
          <span>🌅</span>
          <div>
            <p className="sun-label">Sunrise</p>
            <p className="sun-time">{formatTime(sys.sunrise, timezone)}</p>
          </div>
        </div>
        <div className="sun-item">
          <span>🌇</span>
          <div>
            <p className="sun-label">Sunset</p>
            <p className="sun-time">{formatTime(sys.sunset, timezone)}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default WeatherCard;
