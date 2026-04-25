import { pgTable, text, serial, integer, real, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const itinerariesTable = pgTable("itineraries", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  duration: integer("duration").notNull(),
  region: text("region").notNull(),
  theme: text("theme").notNull(),
  budget: text("budget").notNull(),
  imageUrl: text("image_url").notNull(),
  destinations: jsonb("destinations").$type<string[]>().notNull().default([]),
  pricePerPerson: integer("price_per_person").notNull(),
  rating: real("rating").notNull().default(4.5),
  usageCount: integer("usage_count").notNull().default(0),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  bestMonths: jsonb("best_months").$type<string[]>().notNull().default([]),
  description: text("description").notNull().default(""),
  highlights: jsonb("highlights").$type<string[]>().notNull().default([]),
  inclusions: jsonb("inclusions").$type<string[]>().notNull().default([]),
  exclusions: jsonb("exclusions").$type<string[]>().notNull().default([]),
  days: jsonb("days").$type<Array<{day: number, title: string, location: string, morning: string, afternoon: string, evening: string, hotelName?: string, hotelSlug?: string, estimatedCost: number}>>().notNull().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertItinerarySchema = createInsertSchema(itinerariesTable).omit({ id: true, createdAt: true });
export type InsertItinerary = z.infer<typeof insertItinerarySchema>;
export type Itinerary = typeof itinerariesTable.$inferSelect;
