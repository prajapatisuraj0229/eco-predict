const express = require("express");
const router = express.Router();
const mqttClient = require("../mqtt/mqttClient");
const { getSubscriptionStatus } = require("../mqtt/subscriber");

router.get("/status", (req, res) => {
  const mqttStatus = mqttClient.isConnected() ? "connected" : "disconnected";
  const subscribed = getSubscriptionStatus();
  res.status(200).json({
    mqtt: mqttStatus,
    subscribed: subscribed
  });
});

module.exports = router;
