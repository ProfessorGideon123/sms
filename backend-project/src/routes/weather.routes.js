const express = require("express");
const WeatherSettings = require("../models/WeatherSettings");

const router = express.Router();

// GET /api/weather/current
// Returns the most recent weather settings document (current condition + intensity)
router.get("/current", async (req, res) => {
  try {
    const current = await WeatherSettings.findOne({}).sort({ createdAt: -1 }).lean();

    if (!current) {
      return res.json({ currentCondition: "clear", stormIntensity: 0 });
    }

    return res.json({
      currentCondition: current.currentCondition || "clear",
      stormIntensity:
        typeof current.stormIntensity === "number" ? current.stormIntensity : 0,
    });
  } catch (err) {
    console.error("/api/weather/current error:", err);
    return res.status(500).json({ error: "Failed to retrieve weather settings" });
  }
});

module.exports = router;
