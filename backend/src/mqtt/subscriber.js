const mqttClient = require("./mqttClient");
const sensorService = require("../services/sensorService");
const realtimeService = require("../services/realtimeService");

let isSubscribed = false;

const initMQTT = () => {
  const client = mqttClient.getClient();

  const handleConnect = () => {
    client.subscribe("ecoPredict/sensor/upload", (err) => {
      if (!err) {
        isSubscribed = true;
        console.log("Subscribed:");
        console.log("ecoPredict/sensor/upload");
      } else {
        console.error("MQTT subscription error:", err);
      }
    });
  };

  if (client.connected) {
    handleConnect();
  } else {
    client.on("connect", handleConnect);
  }

  client.on("close", () => {
    isSubscribed = false;
  });

  client.on("message", async (topic, message) => {
    if (topic === "ecoPredict/sensor/upload") {
      try {
        const payload = JSON.parse(message.toString());
        
        // Save to DB and get the created sensorData back.
        // We will modify sensorService.js to return the sensorData record.
        const result = await sensorService.uploadSensorData(payload);
        
        if (result && result.success && result.sensorData) {
          // Emit real-time update using realtimeService.js
          realtimeService.sendSensorUpdate({
            temperature: payload.temperature,
            humidity: payload.humidity,
            airQuality: payload.airQuality,
            timestamp: result.sensorData.timestamp
          });
        }
      } catch (err) {
        console.error("Error processing MQTT message:", err.message);
      }
    }
  });
};

const getSubscriptionStatus = () => {
  return isSubscribed;
};

module.exports = {
  initMQTT,
  getSubscriptionStatus
};
