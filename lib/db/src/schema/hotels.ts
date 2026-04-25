import { pgTable, text, serial, integer, real, boolean, jsonb, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const hotelsTable = pgTable("hotels", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  destinationId: integer("destination_id").notNull(),
  destinationName: text("destination_name").notNull(),
  stars: integer("stars").notNull(),
  type: text("type").notNull(),
  imageUrl: text("image_url").notNull(),
  images: jsonb("images").$type<string[]>().notNull().default([]),
  priceMin: integer("price_min").notNull(),
  priceMax: integer("price_max").notNull(),
  rating: real("rating").notNull().default(4.5),
  reviewCount: integer("review_count").notNull().default(0),
  amenities: jsonb("amenities").$type<string[]>().notNull().default([]),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  isFeatured: boolean("is_featured").notNull().default(false),
  isLuxury: boolean("is_luxury").notNull().default(false),
  description: text("description").notNull().default(""),
  address: text("address").notNull().default(""),
  checkInTime: text("check_in_time").notNull().default("14:00"),
  checkOutTime: text("check_out_time").notNull().default("12:00"),
  latitude: real("latitude"),
  longitude: real("longitude"),
  facilities: jsonb("facilities").$type<string[]>().notNull().default([]),
  policies: jsonb("policies").$type<{pets: string, smoking: string, children: string, cancellation: string}>().notNull().default({pets: "Not allowed", smoking: "No smoking", children: "Welcome", cancellation: "48 hours free cancellation"}),
  createdAt: timestamp("created_at").defaultNow(),
});

export const roomTypesTable = pgTable("room_types", {
  id: serial("id").primaryKey(),
  hotelId: integer("hotel_id").notNull(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  maxGuests: integer("max_guests").notNull(),
  bedType: text("bed_type").notNull(),
  sizeSqft: integer("size_sqft"),
  pricePerNight: integer("price_per_night").notNull(),
  imageUrl: text("image_url").notNull(),
  amenities: jsonb("amenities").$type<string[]>().notNull().default([]),
});

export const insertHotelSchema = createInsertSchema(hotelsTable).omit({ id: true, createdAt: true });
export type InsertHotel = z.infer<typeof insertHotelSchema>;
export type Hotel = typeof hotelsTable.$inferSelect;
export type RoomType = typeof roomTypesTable.$inferSelect;
