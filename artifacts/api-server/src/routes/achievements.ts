import { Router, type IRouter } from "express";
import { z } from "zod/v4";
import { getAchievementsForUser, claimAchievementReward } from "../services/achievements-service";
import { requireAuth } from "../middlewares/require-auth";

const router: IRouter = Router();

const claimParamsSchema = z.object({
  code: z.string().min(1),
});

router.get("/achievements", requireAuth, async (req, res, next) => {
  try {
    const achievements = await getAchievementsForUser(req.user!.id);
    res.status(200).json({ achievements });
  } catch (err) {
    next(err);
  }
});

router.post("/achievements/:code/claim", requireAuth, async (req, res, next) => {
  try {
    const { code } = claimParamsSchema.parse(req.params);
    const result = await claimAchievementReward(req.user!.id, code);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
