const mqtt = require("mqtt");

const publishTestData = () => {
  const client = mqtt.connect("mqtt://test.mosquitto.org");

  const payload = {
    sensorCode: "ESP32_TEST",
    temperature: 29,
    humidity: 66,
    airQuality: 75,
    lat: 26.1,
    lng: 87.9
  };

  client.on("connect", () => {
    client.publish("ecoPredict/sensor/upload", JSON.stringify(payload), { qos: 1 }, () => {
      client.end();
    });
  });
};

module.exports = {
  publishTestData
};

if (require.main === module) {
  console.log("Running publisher test...");
  publishTestData();
}
