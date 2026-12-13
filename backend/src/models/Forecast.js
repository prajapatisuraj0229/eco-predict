const mongoose = require("mongoose");

const forecastSchema = new mongoose.Schema({
  sensorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Sensor",
    required: false
  },
  predictedAQI: {
    type: Number,
    required: true
  },
  riskScore: {
    type: Number,
    required: true
  },
  confidence: {
    type: Number,
    required: true
  },
  category: {
    type: String,
    required: true
  },
  generatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Forecast", forecastSchema);
