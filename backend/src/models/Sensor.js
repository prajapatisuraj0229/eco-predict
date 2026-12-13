const mongoose = require("mongoose");

const sensorSchema = new mongoose.Schema({
  sensorCode: {
    type: String,
    required: true,
    unique: true
  },
  type: {
    type: String,
    default: "ESP32"
  },
  status: {
    type: String,
    default: "active"
  },
  location: {
    lat: {
      type: Number
    },
    lng: {
      type: Number
    }
  },
  lastSeen: {
    type: Date
  }
});

module.exports = mongoose.model("Sensor", sensorSchema);
