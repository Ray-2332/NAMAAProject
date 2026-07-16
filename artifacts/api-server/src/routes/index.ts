import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import challengesRouter from "./challenges";
import decisionsRouter from "./decisions";
import progressRouter from "./progress";
import achievementsRouter from "./achievements";
import habitsRouter from "./habits";
import behaviorProfileRouter from "./behavior-profile";
import aiChatRouter from "./ai-chat";
import aiMessagesRouter from "./ai-messages";
import aiCoachingRouter from "./ai-coaching";
import aiChallengesRouter from "./ai-challenges";
import aiInsightsRouter from "./ai-insights";
import aiRecommendationsRouter from "./ai-recommendations";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(challengesRouter);
router.use(decisionsRouter);
router.use(progressRouter);
router.use(achievementsRouter);
router.use(habitsRouter);
router.use(behaviorProfileRouter);
router.use(aiChatRouter);
router.use(aiMessagesRouter);
router.use(aiCoachingRouter);
router.use(aiChallengesRouter);
router.use(aiInsightsRouter);
router.use(aiRecommendationsRouter);

export default router;
