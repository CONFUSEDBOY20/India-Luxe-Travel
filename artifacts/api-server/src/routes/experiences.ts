import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { experiencesTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  ListExperiencesQueryParams,
  GetExperienceParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /experiences
router.get("/experiences", async (req, res) => {
  try {
    const parsed = ListExperiencesQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};
    const limit = params.limit ?? 20;
    const offset = params.offset ?? 0;

    const conditions = [];
    if (params.destinationId) conditions.push(eq(experiencesTable.destinationId, params.destinationId));
    if (params.type) conditions.push(eq(experiencesTable.type, params.type));

    const query = db.select().from(experiencesTable);
    const data = conditions.length
      ? await query.where(and(...conditions)).limit(limit).offset(offset)
      : await query.limit(limit).offset(offset);

    const total = await db.$count(experiencesTable);
    res.json({ data, total, offset, limit });
  } catch (err) {
    req.log.error(err, "Failed to list experiences");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /experiences/:slug
router.get("/experiences/:slug", async (req, res) => {
  try {
    const parsed = GetExperienceParams.safeParse(req.params);
    if (!parsed.success) return res.status(400).json({ error: "Invalid slug" });
    const [experience] = await db.select().from(experiencesTable)
      .where(eq(experiencesTable.slug, parsed.data.slug))
      .limit(1);
    if (!experience) return res.status(404).json({ error: "Experience not found" });
    res.json(experience);
  } catch (err) {
    req.log.error(err, "Failed to get experience");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
