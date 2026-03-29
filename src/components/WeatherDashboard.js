import React, { useState, useCallback } from 'react';
import axios from 'axios';
import SearchBar from './SearchBar';
import WeatherCard from './WeatherCard';
import WeatherDetails from './WeatherDetails';
import ErrorMessage from './ErrorMessage';
import LoadingSpinner from './LoadingSpinner';
import './WeatherDashboard.css';

// ─── CONFIG ──────────────────────────────────────────────────────────────────
// Replace with your OpenWeatherMap API key from https://openweathermap.org/api
const API_KEY = '62aca126af9b6371b76c7d5e73dfc548';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// ─── COMPONENT ───────────────────────────────────────────────────────────────
function WeatherDashboard() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading]     = useState(false);
  const [error, setError]         = useState(null);
  const [city, setCity]           = useState('');
  const [lastSearched, setLastSearched] = useState('');

  // Fetch current weather + 5-day forecast together
  const fetchWeather = useCallback(async (searchCity) => {
    if (!searchCity.trim()) return;

    setLoading(true);
    setError(null);
    setWeatherData(null);
    setForecastData(null);

    try {
      // Parallel requests using axios
      const [weatherRes, forecastRes] = await Promise.all([
        axios.get(`${BASE_URL}/weather?q=${encodeURIComponent(searchCity)}&appid=${API_KEY}&units=metric`),
        axios.get(`${BASE_URL}/forecast?q=${encodeURIComponent(searchCity)}&appid=${API_KEY}&units=metric`),
      ]);

      setWeatherData(weatherRes.data);
      setForecastData(forecastRes.data);
      setLastSearched(searchCity);
    } catch (err) {
      if (err.response) {
        switch (err.response.status) {
          case 401:
            setError('Invalid API key. Please add your OpenWeatherMap API key in WeatherDashboard.js.');
            break;
          case 404:
            setError(`City "${searchCity}" not found. Check the spelling and try again.`);
            break;
          case 429:
            setError('Too many requests. Please wait a moment and try again.');
            break;
          default:
            setError(`Server error (${err.response.status}). Please try again.`);
        }
      } else if (err.request) {
        setError('Network error. Check your internet connection and try again.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const handleSearch = (searchCity) => {
    setCity(searchCity);
    fetchWeather(searchCity);
  };

  // Get daily forecast (one entry per day at ~noon)
  const getDailyForecast = () => {
    if (!forecastData) return [];
    const daily = {};
    forecastData.list.forEach((item) => {
      const date = new Date(item.dt * 1000).toDateString();
      const hour = new Date(item.dt * 1000).getHours();
      if (!daily[date] || Math.abs(hour - 12) < Math.abs(new Date(daily[date].dt * 1000).getHours() - 12)) {
        daily[date] = item;
      }
    });
    return Object.values(daily).slice(1, 6); // Next 5 days
  };

  return (
    <div className="dashboard">
      {/* Header */}
      <header className="dashboard__header">
        <div className="dashboard__logo">
          <span className="logo-icon">◎</span>
          <h1 className="logo-text">WeatherScope</h1>
        </div>
        <p className="dashboard__tagline">Real-time weather intelligence for any city on Earth</p>
      </header>

      {/* Search */}
      <section className="dashboard__search" aria-label="City search">
        <SearchBar onSearch={handleSearch} loading={loading} />
      </section>

      {/* States */}
      {loading && (
        <section className="dashboard__state" aria-live="polite">
          <LoadingSpinner city={city} />
        </section>
      )}

      {error && !loading && (
        <section className="dashboard__state" aria-live="assertive">
          <ErrorMessage message={error} onRetry={() => fetchWeather(lastSearched)} />
        </section>
      )}

      {/* Results */}
      {weatherData && !loading && !error && (
        <section className="dashboard__results" aria-label="Weather results">
          <WeatherCard data={weatherData} />
          <WeatherDetails data={weatherData} forecast={getDailyForecast()} />
        </section>
      )}

      {/* Empty state */}
      {!weatherData && !loading && !error && (
        <div className="dashboard__empty" aria-hidden="true">
          <div className="empty-illustration">
            <span className="empty-icon">🌍</span>
            <p>Search any city to get started</p>
            <div className="empty-suggestions">
              {['London', 'Tokyo', 'New York', 'Mumbai', 'Sydney'].map((s) => (
                <button key={s} className="suggestion-chip" onClick={() => handleSearch(s)}>
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default WeatherDashboard;
