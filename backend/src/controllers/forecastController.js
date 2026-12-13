const forecastService = require("../services/forecastService");

exports.generate = async (req, res, next) => {
  try {
    const { temperature, humidity, airQuality, latitude, longitude, sensorCode } = req.body;
    
    // Validation for manually triggered forecast
    if (
      temperature === undefined || 
      humidity === undefined || 
      airQuality === undefined || 
      latitude === undefined || 
      longitude === undefined
    ) {
      const err = new Error("temperature, humidity, airQuality, latitude, and longitude are required");
      err.status = 400;
      throw err;
    }

    const result = await forecastService.generateForecast({
      sensorCode,
      temperature,
      humidity,
      airQuality,
      latitude,
      longitude
    });

    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
};

exports.history = async (req, res, next) => {
  try {
    const history = await forecastService.getForecastHistory();
    res.status(200).json(history);
  } catch (err) {
    next(err);
  }
};
