import React from 'react';
import './App.css';
import WeatherDashboard from './components/WeatherDashboard';

function App() {
  return (
    <div className="app-wrapper">
      {/* Ambient background layers */}
      <div className="bg-orb bg-orb--1" aria-hidden="true" />
      <div className="bg-orb bg-orb--2" aria-hidden="true" />
      <div className="bg-grid" aria-hidden="true" />

      <main className="app-main">
        <WeatherDashboard />
      </main>

      <footer className="app-footer">
        <p>Powered by <a href="https://openweathermap.org" target="_blank" rel="noreferrer">OpenWeatherMap</a></p>
      </footer>
    </div>
  );
}

export default App;
