const mqtt = require("mqtt");

let client = null;

const getClient = () => {
  if (!client) {
    client = mqtt.connect("mqtt://test.mosquitto.org", {
      reconnectPeriod: 1000
    });

    client.on("connect", () => {
      console.log("MQTT Connected");
    });

    client.on("error", (err) => {
      console.error("MQTT Connection Error:", err);
    });
  }
  return client;
};

const isConnected = () => {
  return client ? client.connected : false;
};

module.exports = {
  getClient,
  isConnected
};
