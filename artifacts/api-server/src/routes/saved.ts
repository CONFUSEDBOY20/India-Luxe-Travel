import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { savedItemsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";
import {
  ListSavedQueryParams,
  SaveItemBody,
  UnsaveItemParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /saved
router.get("/saved", async (req, res) => {
  try {
    const parsed = ListSavedQueryParams.safeParse(req.query);
    if (!parsed.success || !parsed.data.userId) {
      return res.status(400).json({ error: "userId is required" });
    }
    const data = await db.select().from(savedItemsTable)
      .where(eq(savedItemsTable.userId, parsed.data.userId))
      .limit(50);
    res.json(data);
  } catch (err) {
    req.log.error(err, "Failed to list saved items");
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /saved
router.post("/saved", async (req, res) => {
  try {
    const parsed = SaveItemBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid request body" });
    const [item] = await db.insert(savedItemsTable).values(parsed.data).returning();
    res.status(201).json(item);
  } catch (err) {
    req.log.error(err, "Failed to save item");
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE /saved/:id
router.delete("/saved/:id", async (req, res) => {
  try {
    const parsed = UnsaveItemParams.safeParse(req.params);
    if (!parsed.success) return res.status(400).json({ error: "Invalid id" });
    await db.delete(savedItemsTable).where(eq(savedItemsTable.id, parsed.data.id));
    res.status(204).send();
  } catch (err) {
    req.log.error(err, "Failed to delete saved item");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
