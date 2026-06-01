const express = require("express");

const {
  fetchWeather,
} = require("../controllers/weatherController");

const router = express.Router();

router.get("/:lat/:lon", fetchWeather);

module.exports = router;