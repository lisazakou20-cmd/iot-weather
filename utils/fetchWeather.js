const axios = require("axios");
const Reading = require("../models/Reading");

const URL = "https://api.open-meteo.com/v1/forecast?latitude=36.75&longitude=3.06&current=temperature_2m,relative_humidity_2m";
const BACKUP_URL = "https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=36.75&lon=3.06";

async function fetchWeather() {
  try {
    const { data } = await axios.get(URL, { timeout: 10000 });
    return {
      temperature: data.current.temperature_2m,
      humidity: data.current.relative_humidity_2m,
      timestamp: new Date()
    };
  } catch (err) {
    console.log("Open-Meteo failed:", err.message);
    const { data } = await axios.get(BACKUP_URL, {
      timeout: 10000,
      headers: { "User-Agent": "slini-weather.onrender.com" }
    });
    const now = data.properties.timeseries[0].data.instant.details;
    return {
      temperature: now.air_temperature,
      humidity: now.relative_humidity,
      timestamp: new Date()
    };
  }
}

async function fetchAndStore() {
  return Reading.create(await fetchWeather());
}

module.exports = { fetchWeather, fetchAndStore };
