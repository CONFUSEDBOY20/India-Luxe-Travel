import { pgTable, text, serial, integer, real, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const destinationsTable = pgTable("destinations", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  state: text("state").notNull(),
  region: text("region").notNull(),
  tagline: text("tagline").notNull(),
  imageUrl: text("image_url").notNull(),
  rating: real("rating").notNull().default(4.5),
  hotelCount: integer("hotel_count").notNull().default(0),
  bestSeason: text("best_season").notNull(),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  isFeatured: boolean("is_featured").notNull().default(false),
  about: text("about").notNull().default(""),
  bestTime: text("best_time").notNull().default(""),
  language: text("language").notNull().default(""),
  nearestAirport: text("nearest_airport").notNull().default(""),
  howToReach: text("how_to_reach").notNull().default(""),
  travelTips: jsonb("travel_tips").$type<string[]>().notNull().default([]),
  localCuisine: jsonb("local_cuisine").$type<string[]>().notNull().default([]),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDestinationSchema = createInsertSchema(destinationsTable).omit({ id: true, createdAt: true });
export type InsertDestination = z.infer<typeof insertDestinationSchema>;
export type Destination = typeof destinationsTable.$inferSelect;
