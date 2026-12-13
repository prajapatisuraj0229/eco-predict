const mongoose = require("mongoose");

const sensorDataSchema = new mongoose.Schema({
  sensorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sensor",
    required: true
  },
  temperature: {
    type: Number,
    required: true
  },
  humidity: {
    type: Number,
    required: true
  },
  airQuality: {
    type: Number,
    required: true
  },
  location: {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point"
    },
    coordinates: {
      type: [Number], // [lng, lat]
      required: true
    }
  },
  timestamp: {
    type: Date,
    default: Date.now
  }
});

// Indexes
sensorDataSchema.index({ location: "2dsphere" });
sensorDataSchema.index({ timestamp: -1 });

module.exports = mongoose.model("SensorData", sensorDataSchema);
