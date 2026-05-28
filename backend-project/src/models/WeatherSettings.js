const mongoose = require("mongoose");

const WeatherSettingsSchema = new mongoose.Schema(
	{
		currentCondition: {
			type: String,
			enum: [
				"clear",
				"light_rain",
				"moderate_rain",
				"heavy_rain",
				"light_storm",
				"heavy_storm",
			],
			default: "clear",
		},
		// stormIntensity is a simple 0-100 numeric scale where higher means heavier storm
		stormIntensity: {
			type: Number,
			min: 0,
			max: 100,
			default: 0,
		},
	},
	{
		timestamps: true,
	}
);

module.exports = mongoose.model("WeatherSettings", WeatherSettingsSchema);
