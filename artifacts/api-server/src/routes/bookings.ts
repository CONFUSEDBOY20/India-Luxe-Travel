import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { bookingsTable, hotelsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  ListBookingsQueryParams,
  CreateBookingBody,
  GetBookingParams,
} from "@workspace/api-zod";

const router: IRouter = Router();

// GET /bookings
router.get("/bookings", async (req, res) => {
  try {
    const parsed = ListBookingsQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};
    const query = db.select().from(bookingsTable);
    const data = params.userId
      ? await query.where(eq(bookingsTable.userId, params.userId)).limit(20)
      : await query.limit(20);
    res.json(data);
  } catch (err) {
    req.log.error(err, "Failed to list bookings");
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /bookings
router.post("/bookings", async (req, res) => {
  try {
    const parsed = CreateBookingBody.safeParse(req.body);
    if (!parsed.success) return res.status(400).json({ error: "Invalid request body" });
    const { userId, hotelId, roomType, checkIn, checkOut, guests, rooms } = parsed.data;

    const [hotel] = await db.select().from(hotelsTable).where(eq(hotelsTable.id, hotelId)).limit(1);
    if (!hotel) return res.status(404).json({ error: "Hotel not found" });

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const nights = Math.ceil((checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24));
    const totalPrice = hotel.priceMin * nights * rooms;

    const [booking] = await db.insert(bookingsTable).values({
      userId,
      hotelId,
      hotelName: hotel.name,
      hotelImageUrl: hotel.imageUrl,
      roomType,
      checkIn,
      checkOut,
      guests,
      rooms,
      totalPrice,
      status: "confirmed",
    }).returning();

    res.status(201).json(booking);
  } catch (err) {
    req.log.error(err, "Failed to create booking");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /bookings/:id
router.get("/bookings/:id", async (req, res) => {
  try {
    const parsed = GetBookingParams.safeParse(req.params);
    if (!parsed.success) return res.status(400).json({ error: "Invalid id" });
    const [booking] = await db.select().from(bookingsTable)
      .where(eq(bookingsTable.id, parsed.data.id))
      .limit(1);
    if (!booking) return res.status(404).json({ error: "Booking not found" });
    res.json(booking);
  } catch (err) {
    req.log.error(err, "Failed to get booking");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
