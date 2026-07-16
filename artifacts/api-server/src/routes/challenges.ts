import { Router, type IRouter } from "express";
import { getOrIssueNextChallenge } from "../services/challenge-service";
import { requireAuth } from "../middlewares/require-auth";

const router: IRouter = Router();

router.get("/challenges/next", requireAuth, async (req, res, next) => {
  try {
    const { instance, scenario } = await getOrIssueNextChallenge(req.user!.id);

    // Consequences (balanceDiff/scoreDiff/tags) are intentionally omitted —
    // revealed only in the POST /decisions response, after the choice is made.
    res.status(200).json({
      challengeId: instance.id,
      scenarioId: scenario.id,
      category: scenario.category,
      scenario: scenario.scenario,
      risk: scenario.risk,
      choices: scenario.choices.map((c) => ({
        id: c.id,
        text: c.text,
        emoji: c.emoji,
        color: c.color,
      })),
      expiresAt: instance.expiresAt,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
