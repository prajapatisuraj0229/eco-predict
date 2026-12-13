const axios = require("axios");
const Forecast = require("../models/Forecast");
const Sensor = require("../models/Sensor");
const env = require("../config/env");

const getCategory = (aqi) => {
  if (aqi < 50) return "Low";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Sensitive";
  return "High";
};

const generateForecast = async ({ sensorId, sensorCode, temperature, humidity, airQuality, latitude, longitude }) => {
  const hour = new Date().getHours();
  
  // Call ML Service API
  const mlUrl = env.ML_URL || "http://localhost:8000";
  const mlResponse = await axios.post(`${mlUrl}/predict`, {
    temperature: Number(temperature),
    humidity: Number(humidity),
    airQuality: Number(airQuality),
    hour: Number(hour),
    latitude: Number(latitude),
    longitude: Number(longitude)
  });

  const { predictedAQI, riskScore, confidence } = mlResponse.data;
  const category = getCategory(predictedAQI);

  // If sensorId is not provided but sensorCode is, look up sensor
  let resolvedSensorId = sensorId;
  if (!resolvedSensorId && sensorCode) {
    const sensor = await Sensor.findOne({ sensorCode });
    if (sensor) {
      resolvedSensorId = sensor._id;
    }
  }

  const forecast = new Forecast({
    sensorId: resolvedSensorId,
    predictedAQI,
    riskScore,
    confidence,
    category
  });

  await forecast.save();

  return {
    predictedAQI,
    riskScore,
    confidence,
    category,
    generatedAt: forecast.generatedAt
  };
};

const getForecastHistory = async () => {
  return Forecast.find()
    .sort({ generatedAt: -1 })
    .limit(20)
    .populate("sensorId");
};

module.exports = {
  generateForecast,
  getForecastHistory
};
