const {
  getCurrentWeather,
} = require("../services/weatherService");

const fetchWeather = async (req, res) => {
  try {
    const { lat, lon } = req.params;

    const weather = await getCurrentWeather(
      lat,
      lon
    );

    res.status(200).json(weather);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch weather"
    });
  }
};

module.exports = {
  fetchWeather,
};