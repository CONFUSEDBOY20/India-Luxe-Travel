import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { hotelsTable, roomTypesTable } from "@workspace/db";
import { eq, and, gte, lte, like, or } from "drizzle-orm";
import {
  ListHotelsQueryParams,
  GetHotelParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /hotels
router.get("/hotels", async (req, res) => {
  try {
    const parsed = ListHotelsQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};
    const limit = params.limit ?? 20;
    const offset = params.offset ?? 0;

    const conditions = [];
    if (params.destinationId) conditions.push(eq(hotelsTable.destinationId, params.destinationId));
    if (params.minPrice) conditions.push(gte(hotelsTable.priceMin, params.minPrice));
    if (params.maxPrice) conditions.push(lte(hotelsTable.priceMax, params.maxPrice));
    if (params.stars) conditions.push(eq(hotelsTable.stars, params.stars));
    if (params.type) conditions.push(eq(hotelsTable.type, params.type));
    if (params.search) {
      conditions.push(
        or(
          like(hotelsTable.name, `%${params.search}%`),
          like(hotelsTable.destinationName, `%${params.search}%`)
        )
      );
    }

    const query = db.select().from(hotelsTable);
    const data = conditions.length
      ? await query.where(and(...conditions)).limit(limit).offset(offset)
      : await query.limit(limit).offset(offset);

    const total = await db.$count(hotelsTable);
    res.json({ data, total, offset, limit });
  } catch (err) {
    req.log.error(err, "Failed to list hotels");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /hotels/featured
router.get("/hotels/featured", async (req, res) => {
  try {
    const luxury = await db.select().from(hotelsTable)
      .where(and(eq(hotelsTable.isFeatured, true), eq(hotelsTable.isLuxury, true)))
      .limit(3);
    const budget = await db.select().from(hotelsTable)
      .where(and(eq(hotelsTable.isFeatured, true), eq(hotelsTable.isLuxury, false)))
      .limit(3);
    res.json({ luxury, budget });
  } catch (err) {
    req.log.error(err, "Failed to get featured hotels");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /hotels/:slug
router.get("/hotels/:slug", async (req, res) => {
  try {
    const parsed = GetHotelParams.safeParse(req.params);
    if (!parsed.success) return res.status(400).json({ error: "Invalid slug" });
    const [hotel] = await db.select().from(hotelsTable)
      .where(eq(hotelsTable.slug, parsed.data.slug))
      .limit(1);
    if (!hotel) return res.status(404).json({ error: "Hotel not found" });

    const roomTypes = await db.select().from(roomTypesTable)
      .where(eq(roomTypesTable.hotelId, hotel.id));

    res.json({ ...hotel, roomTypes });
  } catch (err) {
    req.log.error(err, "Failed to get hotel");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
