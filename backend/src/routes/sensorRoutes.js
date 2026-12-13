const express = require("express");
const router = express.Router();
const sensorController = require("../controllers/sensorController");

router.post("/upload", sensorController.upload);
router.get("/live", sensorController.getLive);
router.get("/history", sensorController.getHistory);
router.get("/location", sensorController.getLocation);

module.exports = router;
