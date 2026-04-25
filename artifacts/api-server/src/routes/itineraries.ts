import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { itinerariesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  ListItinerariesQueryParams,
  GetItineraryParams,
  GenerateItineraryBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /itineraries
router.get("/itineraries", async (req, res) => {
  try {
    const parsed = ListItinerariesQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};
    const limit = params.limit ?? 20;
    const offset = params.offset ?? 0;

    const conditions = [];
    if (params.region) conditions.push(eq(itinerariesTable.region, params.region));
    if (params.theme) conditions.push(eq(itinerariesTable.theme, params.theme));
    if (params.budget) conditions.push(eq(itinerariesTable.budget, params.budget));
    if (params.duration) conditions.push(eq(itinerariesTable.duration, params.duration));

    const query = db.select().from(itinerariesTable);
    const data = conditions.length
      ? await query.where(and(...conditions)).limit(limit).offset(offset)
      : await query.limit(limit).offset(offset);

    const total = await db.$count(itinerariesTable);
    res.json({ data, total, offset, limit });
  } catch (err) {
    req.log.error(err, "Failed to list itineraries");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /itineraries/:slug
router.get("/itineraries/:slug", async (req, res) => {
  try {
    const parsed = GetItineraryParams.safeParse(req.params);
    if (!parsed.success) return res.status(400).json({ error: "Invalid slug" });
    const [itinerary] = await db.select().from(itinerariesTable)
      .where(eq(itinerariesTable.slug, parsed.data.slug))
      .limit(1);
    if (!itinerary) return res.status(404).json({ error: "Itinerary not found" });
    res.json(itinerary);
  } catch (err) {
    req.log.error(err, "Failed to get itinerary");
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /plan/generate
router.post("/plan/generate", async (req, res) => {
  try {
    const parsed = GenerateItineraryBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid request body" });
    const body = parsed.data;

    const destName = body.destinations[0] ?? "India";
    const days = [];
    for (let i = 1; i <= body.duration; i++) {
      const isFirst = i === 1;
      const isLast = i === body.duration;
      days.push({
        day: i,
        title: isFirst ? `Arrive in ${destName}` : isLast ? `Farewell ${destName}` : `Explore ${destName} - Day ${i}`,
        location: destName,
        morning: isFirst ? "Check into hotel, freshen up and explore the local market" : "Morning heritage walk and breakfast at a local café",
        afternoon: "Visit key attractions and landmarks. Enjoy authentic local cuisine for lunch.",
        evening: isLast ? "Final dinner at a top restaurant, pack and rest for departure" : "Sunset views, cultural performances, and dinner at a local restaurant",
        hotelName: `Best hotel in ${destName}`,
        estimatedCost: body.budgetTier === "budget" ? 3000 : body.budgetTier === "luxury" ? 25000 : 8000,
      });
    }

    const costPerDay = body.budgetTier === "budget" ? 3000 : body.budgetTier === "luxury" ? 25000 : 8000;
    const totalCost = costPerDay * body.duration;
    const hotelCost = Math.round(totalCost * 0.45);
    const transportCost = Math.round(totalCost * 0.2);
    const foodCost = Math.round(totalCost * 0.2);
    const activitiesCost = Math.round(totalCost * 0.15);

    res.json({
      title: `${body.duration} Days in ${body.destinations.join(", ")} — ${body.groupType} Trip`,
      summary: `A carefully crafted ${body.duration}-day itinerary for ${body.groupSize} ${body.groupType} traveler(s) exploring the best of ${body.destinations.join(", ")}. This ${body.budgetTier} trip covers all the must-see attractions with a focus on ${body.travelStyles.slice(0, 2).join(" and ")}.`,
      days,
      budgetBreakdown: {
        hotels: hotelCost,
        transport: transportCost,
        food: foodCost,
        activities: activitiesCost,
        total: totalCost,
      },
      suggestedHotels: [],
    });
  } catch (err) {
    req.log.error(err, "Failed to generate itinerary");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
