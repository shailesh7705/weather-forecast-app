const axios = require("axios");

const getCurrentWeather = async (lat, lon) => {
  const url =
    `https://api.open-meteo.com/v1/forecast?` +
    `latitude=${lat}` +
    `&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

  const response = await axios.get(url);

  return response.data;
};

module.exports = {
  getCurrentWeather,
};