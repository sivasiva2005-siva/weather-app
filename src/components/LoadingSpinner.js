import React from 'react';
import './LoadingSpinner.css';

function LoadingSpinner({ city }) {
  return (
    <div className="loading-wrapper" aria-live="polite" aria-label={`Loading weather for ${city}`}>
      <div className="spinner-rings">
        <div className="ring ring--1" />
        <div className="ring ring--2" />
        <div className="ring ring--3" />
        <span className="spinner-globe">🌐</span>
      </div>
      <p className="loading-text">
        Fetching weather{city ? ` for <strong>${city}</strong>` : ''}…
      </p>
      <p className="loading-sub">Connecting to OpenWeatherMap</p>
    </div>
  );
}

export default LoadingSpinner;
