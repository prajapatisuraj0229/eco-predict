const { getIO } = require("../sockets/socketServer");

const sendSensorUpdate = (data) => {
  const io = getIO();
  if (io) {
    io.emit("sensor:update", {
      temperature: data.temperature,
      humidity: data.humidity,
      airQuality: data.airQuality,
      timestamp: data.timestamp
    });
  }
};

module.exports = {
  sendSensorUpdate
};
