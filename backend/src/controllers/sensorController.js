const sensorService = require("../services/sensorService");

exports.upload = async (req, res, next) => {
  try {
    const result = await sensorService.uploadSensorData(req.body);
    res.status(201).json({
      success: result.success,
      message: result.message
    });
  } catch (err) {
    next(err);
  }
};

exports.getLive = async (req, res, next) => {
  try {
    const data = await sensorService.getLiveSensorData();
    res.status(200).json(data);
  } catch (err) {
    next(err);
  }
};

exports.getHistory = async (req, res, next) => {
  try {
    const { page, limit } = req.query;
    const result = await sensorService.getSensorDataHistory({ page, limit });
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
};

exports.getLocation = async (req, res, next) => {
  try {
    const geoJSON = await sensorService.getGeoJSONLocations();
    res.status(200).json(geoJSON);
  } catch (err) {
    next(err);
  }
};
