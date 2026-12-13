const Sensor = require("../models/Sensor");
const SensorData = require("../models/SensorData");
const forecastService = require("./forecastService");

const uploadSensorData = async ({ sensorCode, temperature, humidity, airQuality, lat, lng }) => {
  // Validations
  if (!sensorCode) {
    const err = new Error("sensorCode is required");
    err.status = 400;
    throw err;
  }
  if (temperature === undefined || temperature < -20 || temperature > 80) {
    const err = new Error("temperature must be between -20 and 80");
    err.status = 400;
    throw err;
  }
  if (humidity === undefined || humidity < 0 || humidity > 100) {
    const err = new Error("humidity must be between 0 and 100");
    err.status = 400;
    throw err;
  }
  if (airQuality === undefined || airQuality < 0 || airQuality > 500) {
    const err = new Error("airQuality must be between 0 and 500");
    err.status = 400;
    throw err;
  }
  if (lat === undefined || lng === undefined) {
    const err = new Error("Location coordinates (lat, lng) are required");
    err.status = 400;
    throw err;
  }

  const now = new Date();

  // Find or Create / Update Sensor
  let sensor = await Sensor.findOne({ sensorCode });
  if (!sensor) {
    sensor = new Sensor({
      sensorCode,
      location: { lat, lng },
      lastSeen: now
    });
    await sensor.save();
  } else {
    sensor.location = { lat, lng };
    sensor.lastSeen = now;
    await sensor.save();
  }

  // Store Sensor Data
  const sensorData = new SensorData({
    sensorId: sensor._id,
    temperature,
    humidity,
    airQuality,
    location: {
      type: "Point",
      coordinates: [lng, lat] // Standard GeoJSON coordinate order is [longitude, latitude]
    },
    timestamp: now
  });
  await sensorData.save();

  // Asynchronously trigger ML forecast generation
  forecastService.generateForecast({
    sensorId: sensor._id,
    temperature,
    humidity,
    airQuality,
    latitude: lat,
    longitude: lng
  }).catch((err) => {
    console.error("Auto forecast generation failed on sensor upload:", err.message);
  });

  return { success: true, message: "Sensor data stored", sensorData };
};

const getLiveSensorData = async () => {
  return SensorData.find()
    .sort({ timestamp: -1 })
    .limit(20)
    .populate("sensorId");
};

const getSensorDataHistory = async ({ page = 1, limit = 20 }) => {
  const pageNum = parseInt(page, 10) || 1;
  const limitNum = parseInt(limit, 10) || 20;
  const skip = (pageNum - 1) * limitNum;

  const total = await SensorData.countDocuments();
  const data = await SensorData.find()
    .sort({ timestamp: -1 })
    .skip(skip)
    .limit(limitNum)
    .populate("sensorId");

  return {
    data,
    total,
    page: pageNum
  };
};

const getGeoJSONLocations = async () => {
  const sensors = await Sensor.find({ status: "active" });
  const features = sensors.map(sensor => ({
    type: "Feature",
    geometry: {
      type: "Point",
      coordinates: [sensor.location.lng, sensor.location.lat]
    },
    properties: {
      sensorId: sensor._id,
      sensorCode: sensor.sensorCode,
      type: sensor.type,
      status: sensor.status,
      lastSeen: sensor.lastSeen
    }
  }));

  return {
    type: "FeatureCollection",
    features
  };
};

module.exports = {
  uploadSensorData,
  getLiveSensorData,
  getSensorDataHistory,
  getGeoJSONLocations
};
