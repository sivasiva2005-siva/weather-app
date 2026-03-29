# 🌤️ WeatherScope — React Weather App

A responsive, real-time weather application built with React and Axios.  
Fetches live data from the OpenWeatherMap API for any city in the world.

---

## 📁 Project Structure

```
weather-app/
├── public/
│   └── index.html
├── src/
│   ├── App.js                        # Root component
│   ├── App.css                       # Layout & ambient background
│   ├── index.js                      # React entry point
│   ├── index.css                     # Global CSS variables & resets
│   └── components/
│       ├── WeatherDashboard.js       # ⭐ Main component — all weather logic & axios
│       ├── WeatherDashboard.css
│       ├── SearchBar.js              # Search input + submit button
│       ├── SearchBar.css
│       ├── WeatherCard.js            # Current temp, conditions, wind
│       ├── WeatherCard.css
│       ├── WeatherDetails.js         # Pressure, humidity, 5-day forecast
│       ├── WeatherDetails.css
│       ├── ErrorMessage.js           # Error display with retry button
│       ├── ErrorMessage.css
│       ├── LoadingSpinner.js         # Animated loading state
│       └── LoadingSpinner.css
├── package.json
└── README.md
```

---

## ⚡ Quick Start

### Step 1 — Prerequisites

Make sure you have these installed:

```bash
node --version    # v16 or higher required
npm --version     # v8 or higher
```

Download Node.js from https://nodejs.org if needed.

---

### Step 2 — Get Your Free API Key

1. Go to **https://openweathermap.org**
2. Click **Sign In** → **Create an Account** (free)
3. After signup, go to **API Keys** tab in your account dashboard
4. Copy your default API key (or generate a new one)
5. ⚠️ New keys take **10–60 minutes** to activate

---

### Step 3 — Add Your API Key

Open this file in your editor:

```
src/components/WeatherDashboard.js
```

Find line 8:

```js
const API_KEY = 'YOUR_API_KEY_HERE';
```

Replace with your actual key:

```js
const API_KEY = 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6';  // example
```

---

### Step 4 — Install & Run

```bash
# Navigate into the project folder
cd weather-app

# Install all dependencies (React, Axios, etc.)
npm install

# Start the development server
npm start
```

Your app will open automatically at **http://localhost:3000** 🎉

---

## 🛠️ Available Scripts

| Command         | Description                              |
|-----------------|------------------------------------------|
| `npm start`     | Run development server at localhost:3000 |
| `npm run build` | Build optimized production bundle        |
| `npm test`      | Run test suite                           |

---

## 🚀 Deployment

### Option A — Netlify (Recommended, Free)

**Method 1: Drag & Drop (Easiest)**
```bash
npm run build
```
1. Go to **https://netlify.com** and sign in
2. Drag the `build/` folder onto the Netlify dashboard
3. Your site is live instantly with a free URL ✅

**Method 2: Netlify CLI**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=build
```

---

### Option B — Vercel (Free)

```bash
npm install -g vercel
npm run build
vercel --prod
```

Or connect your GitHub repo at **https://vercel.com** for automatic deploys on every push.

---

### Option C — GitHub Pages (Free)

1. Install the GitHub Pages package:
```bash
npm install --save-dev gh-pages
```

2. Add these to `package.json`:
```json
"homepage": "https://YOUR_USERNAME.github.io/weather-app",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
```

3. Deploy:
```bash
npm run deploy
```

---

### Option D — Firebase Hosting (Free Tier)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting        # select "build" as public directory
npm run build
firebase deploy
```

---

## 🔑 Environment Variables (Best Practice for Production)

Instead of hardcoding your API key, use a `.env` file:

1. Create a `.env` file in the project root:
```
REACT_APP_WEATHER_API_KEY=your_actual_api_key_here
```

2. Update `WeatherDashboard.js`:
```js
const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
```

3. Add `.env` to `.gitignore` so it's never committed to GitHub:
```
.env
```

4. On Netlify/Vercel, add the environment variable in their dashboard under **Environment Variables**.

---

## 🌐 API Reference

This app uses **OpenWeatherMap** free tier (1,000 calls/day):

| Endpoint         | Used For                    |
|------------------|-----------------------------|
| `/weather`       | Current weather conditions  |
| `/forecast`      | 5-day / 3-hour forecast     |

API Docs: https://openweathermap.org/api

---

## 🐛 Common Issues

| Problem | Solution |
|---|---|
| `401 Unauthorized` | API key is wrong or not yet active (wait up to 1 hour after signup) |
| `404 Not Found` | City name is misspelled — try adding country code e.g. `London,GB` |
| `Network Error` | Check internet connection; CORS issues are handled by OpenWeatherMap |
| White screen | Check browser console for errors; ensure `npm install` was run |

---

## 📦 Dependencies

- **react** ^18 — UI framework
- **react-dom** ^18 — DOM rendering
- **axios** ^1.6 — HTTP requests
- **react-scripts** 5 — CRA build tooling

---

Built with ❤️ using React + OpenWeatherMap API
