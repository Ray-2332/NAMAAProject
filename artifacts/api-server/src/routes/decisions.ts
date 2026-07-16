import { Router, type IRouter } from "express";
import { z } from "zod/v4";
import { recordDecision } from "../services/decision-service";
import { getDecisionHistory } from "../services/progress-service";
import { requireAuth } from "../middlewares/require-auth";

const router: IRouter = Router();

const decideSchema = z.object({
  challengeId: z.string().min(1),
  choiceId: z.number().int(),
});

const historyQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(100).default(20),
  offset: z.coerce.number().int().min(0).default(0),
});

router.post("/decisions", requireAuth, async (req, res, next) => {
  try {
    const { challengeId, choiceId } = decideSchema.parse(req.body);
    const result = await recordDecision(req.user!.id, challengeId, choiceId);
    res.status(201).json(result);
  } catch (err) {
    next(err);
  }
});

router.get("/decisions", requireAuth, async (req, res, next) => {
  try {
    const { limit, offset } = historyQuerySchema.parse(req.query);
    const page = await getDecisionHistory(req.user!.id, limit, offset);
    res.status(200).json(page);
  } catch (err) {
    next(err);
  }
});

export default router;
