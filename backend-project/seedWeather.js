const mongoose = require("mongoose");
const dotenv = require("dotenv");
const WeatherSettings = require("./src/models/WeatherSettings");

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/sms";

async function seedWeather() {
  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });

  const active = await WeatherSettings.findOne({}).sort({ createdAt: -1 });
  if (active) {
    console.log("Existing weather settings found, updating to heavy storm sample.");
    active.currentCondition = "heavy_storm";
    active.stormIntensity = 85;
    await active.save();
  } else {
    console.log("Creating sample weather settings for heavy storm.");
    await WeatherSettings.create({ currentCondition: "heavy_storm", stormIntensity: 85 });
  }

  console.log("Weather seed complete.");
  await mongoose.disconnect();
}

seedWeather().catch((err) => {
  console.error("Weather seed failed:", err);
  process.exit(1);
});
