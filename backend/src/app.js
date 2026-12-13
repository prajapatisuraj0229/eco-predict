const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const env = require("./config/env");
const sensorRoutes = require("./routes/sensorRoutes");
const authRoutes = require("./routes/authRoutes");
const mqttRoutes = require("./routes/mqttRoutes");
const forecastRoutes = require("./routes/forecastRoutes");

const app = express();

// Security Headers
app.use(helmet());

// CORS configuration
app.use(cors({
  origin: env.CLIENT_URL
}));

// Body parser
app.use(express.json());

// Logger
app.use(morgan("dev"));

// Health check route
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "ecoPredict"
  });
});

// APIs
app.use("/api/sensor", sensorRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/mqtt", mqttRoutes);
app.use("/api/forecast", forecastRoutes);

// Global Error Handler
app.use((err, req, res, next) => {
  console.error("Global Error Handler Caught:", err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || "Internal Server Error"
  });
});

module.exports = app;
