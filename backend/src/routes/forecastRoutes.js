const express = require("express");
const router = express.Router();
const forecastController = require("../controllers/forecastController");

router.post("/generate", forecastController.generate);
router.get("/history", forecastController.history);

module.exports = router;
