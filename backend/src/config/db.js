const mongoose = require("mongoose");
const env = require("./env");

const connectDB = async () => {
  const primaryUri = env.MONGO_URI;
  const localUri = "mongodb://127.0.0.1:27017/ecoPredict";

  if (!primaryUri) {
    try {
      await mongoose.connect(localUri);
      console.log("MongoDB Connected");
      return;
    } catch (err) {
      console.error("MongoDB Connection Failed:", err.message);
      process.exit(1);
    }
  }

  try {
    await mongoose.connect(primaryUri, { serverSelectionTimeoutMS: 5000 });
    console.log("MongoDB Connected");
  } catch (err) {
    console.warn(`Primary MongoDB connection failed (${err.message}). Attempting fallback to local MongoDB...`);
    try {
      await mongoose.connect(localUri, { serverSelectionTimeoutMS: 5000 });
      console.log("MongoDB Connected");
    } catch (fallbackErr) {
      console.error("Fallback MongoDB Connection Failed:", fallbackErr.message);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
