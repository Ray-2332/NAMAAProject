import { Router, type IRouter } from "express";
import { z } from "zod/v4";
import { coachingCheckIn } from "../services/ai/coach-service";
import { requireAuth } from "../middlewares/require-auth";
import { aiRateLimit } from "../middlewares/ai-rate-limit";

const router: IRouter = Router();

const coachingSchema = z.object({
  lang: z.enum(["en", "ar"]).default("en"),
});

router.post("/ai/coaching", requireAuth, aiRateLimit, async (req, res, next) => {
  try {
    const { lang } = coachingSchema.parse(req.body ?? {});
    const message = await coachingCheckIn(req.user!.id, lang);
    res.status(200).json({ message });
  } catch (err) {
    next(err);
  }
});

export default router;
