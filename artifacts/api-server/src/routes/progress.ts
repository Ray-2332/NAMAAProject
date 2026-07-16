import { Router, type IRouter } from "express";
import { z } from "zod/v4";
import {
  getOrCreateProgress,
  setJourney,
  toSnapshot,
  getActivityCalendar,
  JOURNEYS,
} from "../services/progress-service";
import { requireAuth } from "../middlewares/require-auth";

const router: IRouter = Router();

const setJourneySchema = z.object({
  journey: z.enum(JOURNEYS),
});

const calendarQuerySchema = z.object({
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "month must be in YYYY-MM format"),
});

router.get("/progress", requireAuth, async (req, res, next) => {
  try {
    const progress = await getOrCreateProgress(req.user!.id);
    res.status(200).json(toSnapshot(progress));
  } catch (err) {
    next(err);
  }
});

router.put("/progress/journey", requireAuth, async (req, res, next) => {
  try {
    const { journey } = setJourneySchema.parse(req.body);
    const progress = await setJourney(req.user!.id, journey);
    res.status(200).json(toSnapshot(progress));
  } catch (err) {
    next(err);
  }
});

router.get("/progress/calendar", requireAuth, async (req, res, next) => {
  try {
    const { month } = calendarQuerySchema.parse(req.query);
    const calendar = await getActivityCalendar(req.user!.id, month);
    res.status(200).json(calendar);
  } catch (err) {
    next(err);
  }
});

export default router;
