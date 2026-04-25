import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { destinationsTable } from "@workspace/db";
import { like, eq, and, or } from "drizzle-orm";
import {
  ListDestinationsQueryParams,
  GetFeaturedDestinationsQueryParams,
  GetDestinationsBySeasonQueryParams,
  GetDestinationParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /destinations
router.get("/destinations", async (req, res) => {
  try {
    const parsed = ListDestinationsQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};
    const limit = params.limit ?? 20;
    const offset = params.offset ?? 0;

    const conditions = [];
    if (params.region) conditions.push(eq(destinationsTable.region, params.region));
    if (params.search) {
      conditions.push(
        or(
          like(destinationsTable.name, `%${params.search}%`),
          like(destinationsTable.state, `%${params.search}%`)
        )
      );
    }

    const query = db.select().from(destinationsTable);
    const data = conditions.length
      ? await query.where(and(...conditions)).limit(limit).offset(offset)
      : await query.limit(limit).offset(offset);

    const total = await db.$count(destinationsTable);
    res.json({ data, total, offset, limit });
  } catch (err) {
    req.log.error(err, "Failed to list destinations");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /destinations/featured
router.get("/destinations/featured", async (req, res) => {
  try {
    const parsed = GetFeaturedDestinationsQueryParams.safeParse(req.query);
    const limit = parsed.success ? (parsed.data.limit ?? 6) : 6;
    const data = await db.select().from(destinationsTable)
      .where(eq(destinationsTable.isFeatured, true))
      .limit(limit);
    res.json(data);
  } catch (err) {
    req.log.error(err, "Failed to get featured destinations");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /destinations/by-season
router.get("/destinations/by-season", async (req, res) => {
  try {
    const parsed = GetDestinationsBySeasonQueryParams.safeParse(req.query);
    const month = parsed.success && parsed.data.month ? parsed.data.month : new Date().getMonth() + 1;
    const seasonMap: Record<number, string[]> = {
      1: ["Oct-Mar", "Nov-Feb", "Oct-Feb"],
      2: ["Oct-Mar", "Nov-Feb", "Oct-Feb"],
      3: ["Mar-Jun", "Mar-May", "Sep-Nov"],
      4: ["Mar-Jun", "Apr-Jun", "Mar-Jun"],
      5: ["Apr-Jun", "Mar-May"],
      6: ["Jun-Sep", "Year-round"],
      7: ["Jun-Sep", "Year-round"],
      8: ["Jun-Sep", "Year-round"],
      9: ["Sep-Nov", "Sep-Mar", "Oct-Mar"],
      10: ["Oct-Mar", "Oct-Feb", "Sep-Nov"],
      11: ["Nov-Feb", "Oct-Mar", "Nov-Apr"],
      12: ["Oct-Mar", "Nov-Feb", "Dec-Feb"],
    };
    const seasons = seasonMap[month] ?? ["Year-round"];
    const data = await db.select().from(destinationsTable)
      .where(eq(destinationsTable.isFeatured, true))
      .limit(6);
    res.json(data);
  } catch (err) {
    req.log.error(err, "Failed to get seasonal destinations");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /destinations/:slug
router.get("/destinations/:slug", async (req, res) => {
  try {
    const parsed = GetDestinationParams.safeParse(req.params);
    if (!parsed.success) return res.status(400).json({ error: "Invalid slug" });
    const [destination] = await db.select().from(destinationsTable)
      .where(eq(destinationsTable.slug, parsed.data.slug))
      .limit(1);
    if (!destination) return res.status(404).json({ error: "Destination not found" });

    const nearby = await db.select().from(destinationsTable)
      .where(and(
        eq(destinationsTable.region, destination.region),
        eq(destinationsTable.id, destination.id)
      ))
      .limit(4);

    const topAttractions = [
      {
        id: 1,
        name: `${destination.name} Heritage Walk`,
        type: "Heritage",
        description: `Explore the historic landmarks of ${destination.name} with a guided walking tour.`,
        imageUrl: destination.imageUrl,
        entryFee: "Free",
        timings: "6:00 AM - 8:00 PM",
        rating: 4.7,
      },
    ];

    const result = {
      ...destination,
      topAttractions,
      nearbyDestinations: nearby.filter((d) => d.id !== destination.id),
    };

    res.json(result);
  } catch (err) {
    req.log.error(err, "Failed to get destination");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
