import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { reviewsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  ListReviewsQueryParams,
  CreateReviewBody,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /reviews
router.get("/reviews", async (req, res) => {
  try {
    const parsed = ListReviewsQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};
    const limit = params.limit ?? 10;

    const conditions = [];
    if (params.destinationId) conditions.push(eq(reviewsTable.destinationId, params.destinationId));
    if (params.hotelId) conditions.push(eq(reviewsTable.hotelId, params.hotelId));

    const query = db.select().from(reviewsTable);
    const data = conditions.length
      ? await query.where(and(...conditions)).limit(limit)
      : await query.limit(limit);

    res.json(data);
  } catch (err) {
    req.log.error(err, "Failed to list reviews");
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /reviews
router.post("/reviews", async (req, res) => {
  try {
    const parsed = CreateReviewBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid request body", details: parsed.error });
    const [review] = await db.insert(reviewsTable).values({
      ...parsed.data,
      verifiedTraveler: false,
    }).returning();
    res.status(201).json(review);
  } catch (err) {
    req.log.error(err, "Failed to create review");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
