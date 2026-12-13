const http = require("http");
const app = require("./app");
const env = require("./config/env");
const connectDB = require("./config/db");
const { initSocket } = require("./sockets/socketServer");
const { initMQTT } = require("./mqtt/subscriber");

// Create HTTP server wrapping express app
const server = http.createServer(app);

// Initialize Socket.IO
initSocket(server);

// Start server
server.listen(env.PORT, () => {
  console.log(`Server running on port ${env.PORT}`);
});

// Connect to MongoDB
connectDB();

// Initialize MQTT subscription
initMQTT();
