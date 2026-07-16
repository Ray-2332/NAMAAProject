import { Router, type IRouter } from "express";
import { computeBehaviorProfile, detectPatterns, computeFinancialMood } from "../services/behavior-profile";
import { getRecentDecisionsForProfile } from "../services/progress-service";
import { requireAuth } from "../middlewares/require-auth";

const router: IRouter = Router();

router.get("/behavior-profile", requireAuth, async (req, res, next) => {
  try {
    const history = await getRecentDecisionsForProfile(req.user!.id);
    const profile = computeBehaviorProfile(history);
    const patterns = detectPatterns(history, profile);
    const mood = computeFinancialMood(profile, history);

    res.status(200).json({ profile, patterns, mood });
  } catch (err) {
    next(err);
  }
});

export default router;
