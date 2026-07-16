import { Router, type IRouter } from "express";
import { z } from "zod/v4";
import { chat } from "../services/ai/coach-service";
import { requireAuth } from "../middlewares/require-auth";
import { aiRateLimit } from "../middlewares/ai-rate-limit";

const router: IRouter = Router();

const chatSchema = z.object({
  message: z.string().trim().min(1).max(2000),
  lang: z.enum(["en", "ar"]).default("en"),
});

router.post("/ai/chat", requireAuth, aiRateLimit, async (req, res, next) => {
  try {
    const { message, lang } = chatSchema.parse(req.body);
    const reply = await chat(req.user!.id, message, lang);
    res.status(200).json({ reply });
  } catch (err) {
    next(err);
  }
});

export default router;
