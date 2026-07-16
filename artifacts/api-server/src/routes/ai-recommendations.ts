import { Router, type IRouter } from "express";
import { z } from "zod/v4";
import { getRecommendations } from "../services/ai/coach-service";
import { requireAuth } from "../middlewares/require-auth";
import { aiRateLimit } from "../middlewares/ai-rate-limit";

const router: IRouter = Router();

const langQuerySchema = z.object({
  lang: z.enum(["en", "ar"]).default("en"),
});

router.get("/ai/recommendations", requireAuth, aiRateLimit, async (req, res, next) => {
  try {
    const { lang } = langQuerySchema.parse(req.query);
    const result = await getRecommendations(req.user!.id, lang);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
