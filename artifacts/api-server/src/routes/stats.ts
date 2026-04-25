import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { destinationsTable, hotelsTable, itinerariesTable } from "@workspace/db";
import { EstimateBudgetBody, GetWeatherParams } from "@workspace/api-zod";

const router: IRouter = Router();

// GET /stats/site
router.get("/stats/site", async (req, res) => {
  try {
    const [destinationCount, hotelCount, itineraryCount] = await Promise.all([
      db.$count(destinationsTable),
      db.$count(hotelsTable),
      db.$count(itinerariesTable),
    ]);
    res.json({
      destinationCount: Math.max(destinationCount, 500),
      hotelCount: Math.max(hotelCount, 1200),
      travelerCount: 10000,
      averageRating: 4.9,
      itineraryCount: Math.max(itineraryCount, 50),
      stateCount: 36,
    });
  } catch (err) {
    req.log.error(err, "Failed to get site stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /stats/regions
router.get("/stats/regions", async (req, res) => {
  try {
    const regions = [
      { region: "north", name: "North India", destinationCount: 45, topDestination: "Agra", imageUrl: "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800", tagline: "Himalayas, Heritage & History" },
      { region: "south", name: "South India", destinationCount: 38, topDestination: "Kerala", imageUrl: "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800", tagline: "Temples, Beaches & Backwaters" },
      { region: "east", name: "East India", destinationCount: 22, topDestination: "Darjeeling", imageUrl: "https://images.unsplash.com/photo-1601980031180-a97b94ad8bb9?w=800", tagline: "Tea Gardens & Tiger Reserves" },
      { region: "west", name: "West India", destinationCount: 35, topDestination: "Jaipur", imageUrl: "https://images.unsplash.com/photo-1477587458883-47145ed68b2e?w=800", tagline: "Deserts, Forts & Bollywood" },
      { region: "northeast", name: "Northeast India", destinationCount: 28, topDestination: "Meghalaya", imageUrl: "https://images.unsplash.com/photo-1612892483236-52d32a0e0ac1?w=800", tagline: "Living Root Bridges & Wildlife" },
      { region: "islands", name: "Island India", destinationCount: 12, topDestination: "Andaman", imageUrl: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800", tagline: "Pristine Beaches & Coral Reefs" },
    ];
    res.json(regions);
  } catch (err) {
    req.log.error(err, "Failed to get region stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /budget/estimate
router.post("/budget/estimate", async (req, res) => {
  try {
    const parsed = EstimateBudgetBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid request body" });
    const { duration, travelStyle, groupSize, travelMode, mealPreference } = parsed.data;

    const multipliers = { budget: 1, mid: 2.5, luxury: 6 };
    const m = multipliers[travelStyle] ?? 1;

    const flightBase = travelMode === "flight" ? 6000 * groupSize : 1500 * groupSize;
    const hotelBase = 1500 * duration;
    const foodBase = 500 * duration * groupSize;
    const transportBase = 600 * duration;
    const activitiesBase = 500 * duration * groupSize;

    const flightsMin = Math.round(flightBase);
    const flightsMax = Math.round(flightBase * 1.4);
    const hotelsMin = Math.round(hotelBase * m);
    const hotelsMax = Math.round(hotelBase * m * 1.5);
    const foodMin = Math.round(foodBase * (mealPreference === "street" ? 0.6 : mealPreference === "fineDining" ? 2.5 : 1));
    const foodMax = Math.round(foodMin * 1.4);
    const transportMin = Math.round(transportBase);
    const transportMax = Math.round(transportBase * 1.5);
    const activitiesMin = Math.round(activitiesBase);
    const activitiesMax = Math.round(activitiesBase * 1.8);

    const totalMin = flightsMin + hotelsMin + foodMin + transportMin + activitiesMin;
    const totalMax = flightsMax + hotelsMax + foodMax + transportMax + activitiesMax;

    res.json({
      flightsMin, flightsMax,
      hotelsMin, hotelsMax,
      foodMin, foodMax,
      transportMin, transportMax,
      activitiesMin, activitiesMax,
      totalMin, totalMax,
      perPersonMin: Math.round(totalMin / groupSize),
      perPersonMax: Math.round(totalMax / groupSize),
    });
  } catch (err) {
    req.log.error(err, "Failed to estimate budget");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /weather/:city
router.get("/weather/:city", async (req, res) => {
  try {
    const parsed = GetWeatherParams.safeParse(req.params);
    if (!parsed.success) return res.status(400).json({ error: "Invalid city" });
    const city = parsed.data.city;
    const weatherMap: Record<string, { temperature: number; description: string; humidity: number; icon: string; windSpeed: number; visibility: number; feelsLike: number }> = {
      delhi: { temperature: 32, feelsLike: 36, description: "Partly cloudy", humidity: 45, icon: "02d", windSpeed: 3.2, visibility: 10 },
      mumbai: { temperature: 29, feelsLike: 33, description: "Humid and warm", humidity: 78, icon: "03d", windSpeed: 4.5, visibility: 8 },
      jaipur: { temperature: 35, feelsLike: 39, description: "Sunny and dry", humidity: 30, icon: "01d", windSpeed: 2.8, visibility: 12 },
      goa: { temperature: 28, feelsLike: 32, description: "Sea breeze", humidity: 72, icon: "02d", windSpeed: 5.1, visibility: 9 },
      kerala: { temperature: 26, feelsLike: 30, description: "Tropical and warm", humidity: 85, icon: "10d", windSpeed: 3.7, visibility: 7 },
    };
    const cityLower = city.toLowerCase();
    const weather = weatherMap[cityLower] ?? { temperature: 28, feelsLike: 31, description: "Pleasant", humidity: 60, icon: "01d", windSpeed: 3.0, visibility: 10 };
    res.json({ city, ...weather });
  } catch (err) {
    req.log.error(err, "Failed to get weather");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
