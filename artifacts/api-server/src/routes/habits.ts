import { Router, type IRouter } from "express";
import { z } from "zod/v4";
import { getTodayHabits, completeHabit } from "../services/habits-service";
import { requireAuth } from "../middlewares/require-auth";

const router: IRouter = Router();

const completeParamsSchema = z.object({
  code: z.string().min(1),
});

router.get("/habits", requireAuth, async (req, res, next) => {
  try {
    const habits = await getTodayHabits(req.user!.id);
    res.status(200).json({ habits });
  } catch (err) {
    next(err);
  }
});

router.post("/habits/:code/complete", requireAuth, async (req, res, next) => {
  try {
    const { code } = completeParamsSchema.parse(req.params);
    const result = await completeHabit(req.user!.id, code);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

export default router;
