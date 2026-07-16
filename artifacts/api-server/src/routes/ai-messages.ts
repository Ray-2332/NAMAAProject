import { Router, type IRouter } from "express";
import { getRecentMessages } from "../services/ai/conversation-service";
import { requireAuth } from "../middlewares/require-auth";

const router: IRouter = Router();

// A plain DB read (not an AI call), so it's intentionally not behind
// aiRateLimit — only /ai/chat, /ai/coaching, and the structured-generation
// endpoints cost real Anthropic requests.
router.get("/ai/messages", requireAuth, async (req, res, next) => {
  try {
    const rows = await getRecentMessages(req.user!.id);
    res.status(200).json({
      messages: rows.map((m) => ({
        id: m.id,
        role: m.role,
        content: m.content,
        createdAt: m.createdAt,
      })),
    });
  } catch (err) {
    next(err);
  }
});

export default router;
