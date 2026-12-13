require("dotenv").config();

const env = {
  PORT: parseInt(process.env.PORT || "5000", 10),
  MONGO_URI: process.env.MONGO_URI || "",
  JWT_SECRET: process.env.JWT_SECRET || "default_jwt_secret",
  CLIENT_URL: process.env.CLIENT_URL || "http://localhost:5173",
  NODE_ENV: process.env.NODE_ENV || "development",
  ML_URL: process.env.ML_URL || "http://localhost:8000"
};

// Simple validation
if (!env.MONGO_URI) {
  console.warn("WARNING: MONGO_URI is not defined in the environment variables!");
}

module.exports = env;
