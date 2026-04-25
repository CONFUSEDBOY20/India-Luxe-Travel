import { pgTable, text, serial, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const savedItemsTable = pgTable("saved_items", {
  id: serial("id").primaryKey(),
  userId: text("user_id").notNull(),
  itemType: text("item_type").notNull(),
  itemId: integer("item_id").notNull(),
  itemName: text("item_name").notNull(),
  itemImageUrl: text("item_image_url").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertSavedItemSchema = createInsertSchema(savedItemsTable).omit({ id: true, createdAt: true });
export type InsertSavedItem = z.infer<typeof insertSavedItemSchema>;
export type SavedItem = typeof savedItemsTable.$inferSelect;
