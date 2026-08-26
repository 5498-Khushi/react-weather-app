# React Weather App

A responsive weather dashboard built using React JS and public APIs.

## Project Overview

This project demonstrates API integration in a React JS application. Users can enter a city name and retrieve current weather information using the Open-Meteo API.

The application uses the Open-Meteo Geocoding API to obtain the latitude and longitude of a city and then uses the Open-Meteo Weather API to retrieve current weather information.

## Features

- Search weather by city
- Real-time weather data from a public API
- Temperature display
- Humidity information
- Wind speed information
- Weather condition display
- Loading state
- Error handling
- Responsive design
- Reusable React components

## Technologies Used

- React JS
- JavaScript
- Vite
- HTML5
- CSS3
- Fetch API
- Open-Meteo API

## Project Structure

```text
react-weather-app/
│
├── public/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx
│   │   └── WeatherCard.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── package.json
├── package-lock.json
└── vite.config.js
