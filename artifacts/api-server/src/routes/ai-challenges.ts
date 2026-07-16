import { Router, type IRouter } from "express";
import { z } from "zod/v4";
import { getOrGenerateChallenge } from "../services/ai/challenge-generation-service";
import { requireAuth } from "../middlewares/require-auth";
import { aiRateLimit } from "../middlewares/ai-rate-limit";

const router: IRouter = Router();

const langQuerySchema = z.object({
  lang: z.enum(["en", "ar"]).default("en"),
});

router.get("/ai/challenges/daily", requireAuth, aiRateLimit, async (req, res, next) => {
  try {
    const { lang } = langQuerySchema.parse(req.query);
    const challenge = await getOrGenerateChallenge(req.user!.id, "daily", lang);
    res.status(200).json(challenge);
  } catch (err) {
    next(err);
  }
});

router.get("/ai/challenges/weekly", requireAuth, aiRateLimit, async (req, res, next) => {
  try {
    const { lang } = langQuerySchema.parse(req.query);
    const challenge = await getOrGenerateChallenge(req.user!.id, "weekly", lang);
    res.status(200).json(challenge);
  } catch (err) {
    next(err);
  }
});

export default router;
