import { Router, type IRouter } from "express";
import healthRouter from "./health";
import destinationsRouter from "./destinations";
import hotelsRouter from "./hotels";
import itinerariesRouter from "./itineraries";
import experiencesRouter from "./experiences";
import reviewsRouter from "./reviews";
import bookingsRouter from "./bookings";
import statsRouter from "./stats";
import savedRouter from "./saved";
import authRouter from "./auth";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(destinationsRouter);
router.use(hotelsRouter);
router.use(itinerariesRouter);
router.use(experiencesRouter);
router.use(reviewsRouter);
router.use(bookingsRouter);
router.use(statsRouter);
router.use(savedRouter);

export default router;
