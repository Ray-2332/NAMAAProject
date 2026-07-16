import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQueryClient } from '@tanstack/react-query';
import {
  useGetAiMessages,
  useAiChat,
  useAiCoachingCheckIn,
  useGetAiInsights,
  useGetAiRecommendations,
  useGetAiDailyChallenge,
  getGetAiMessagesQueryKey,
  getGetAiInsightsQueryKey,
  getGetAiRecommendationsQueryKey,
  ApiError,
} from '@workspace/api-client-react';
import { Send, Sparkles, Lightbulb, Target, Loader2, Bot } from 'lucide-react';
import { useLang } from '@/lib/i18n-context';
import { Input } from '@/components/ui/input';

const SEVERITY_STYLE: Record<string, string> = {
  good: 'bg-teal-50 border-teal-100 text-teal-700',
  watch: 'bg-amber-50 border-amber-100 text-amber-700',
  risk: 'bg-red-50 border-red-100 text-red-700',
};

// Matches the stable prefix of the backend's COACHING_CHECK_IN_PROMPT
// (services/ai/prompts.ts) — display-only, so a stored English trigger
// prompt never shows up raw inside an otherwise-Arabic conversation.
function isCoachingTrigger(content: string): boolean {
  return content.startsWith('(Requested a coaching check-in.)');
}

export default function Assistant() {
  const { lang, isRTL } = useLang();
  const queryClient = useQueryClient();

  const { data: history, isLoading: historyLoading } = useGetAiMessages();
  const chatMutation = useAiChat();
  const coachingMutation = useAiCoachingCheckIn();
  const dailyChallengeQuery = useGetAiDailyChallenge({ lang });
  const insightsQuery = useGetAiInsights({ lang }, { query: { enabled: false, queryKey: getGetAiInsightsQueryKey({ lang }) } });
  const recommendationsQuery = useGetAiRecommendations(
    { lang },
    { query: { enabled: false, queryKey: getGetAiRecommendationsQueryKey({ lang }) } },
  );

  const [input, setInput] = useState('');
  const [pendingUserText, setPendingUserText] = useState<string | null>(null);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [panel, setPanel] = useState<'insights' | 'recommendations' | null>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const isThinking = chatMutation.isPending || coachingMutation.isPending;
  const messages = history?.messages ?? [];

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, pendingUserText, isThinking]);

  function describeError(err: unknown): string {
    if (err instanceof ApiError && err.status === 429) {
      return lang === 'ar' ? 'طلبات كثيرة على المساعد — جرّب بعد شوي.' : 'Too many AI requests — try again in a few minutes.';
    }
    return lang === 'ar' ? 'تعذّر الوصول للمساعد الذكي حالياً.' : 'Could not reach the AI assistant right now.';
  }

  async function handleSend() {
    const text = input.trim();
    if (!text || isThinking) return;
    setErrorText(null);
    setInput('');
    setPendingUserText(text);
    try {
      await chatMutation.mutateAsync({ data: { message: text, lang } });
      await queryClient.invalidateQueries({ queryKey: getGetAiMessagesQueryKey() });
    } catch (err) {
      setErrorText(describeError(err));
      setInput(text);
    } finally {
      setPendingUserText(null);
    }
  }

  async function handleCoaching() {
    if (isThinking) return;
    setErrorText(null);
    setPendingUserText(lang === 'ar' ? 'أعطني تحفيز سريع ✨' : 'Give me a quick check-in ✨');
    try {
      await coachingMutation.mutateAsync({ data: { lang } });
      await queryClient.invalidateQueries({ queryKey: getGetAiMessagesQueryKey() });
    } catch (err) {
      setErrorText(describeError(err));
    } finally {
      setPendingUserText(null);
    }
  }

  async function handleShowInsights() {
    setPanel(panel === 'insights' ? null : 'insights');
    if (!insightsQuery.data) await insightsQuery.refetch();
  }

  async function handleShowRecommendations() {
    setPanel(panel === 'recommendations' ? null : 'recommendations');
    if (!recommendationsQuery.data) await recommendationsQuery.refetch();
  }

  return (
    <div className="pb-32">
      <div className="p-6 pt-10 pb-4">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-2xl bg-gradient-ai flex items-center justify-center shrink-0 shadow-sm">
            <Bot className="w-5 h-5 text-white" strokeWidth={2.25} />
          </div>
          <div>
            <h1 className="text-lg font-black">{lang === 'ar' ? 'المساعد المالي الذكي' : 'AI Financial Assistant'}</h1>
            <p className="text-xs text-[#071E2F]/50">
              {lang === 'ar' ? 'يعرف رحلتك ويتابع تقدّمك' : 'Knows your journey, tracks your progress'}
            </p>
          </div>
        </div>

        {dailyChallengeQuery.data && (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-2xl p-4 mb-3">
            <p className="text-[10px] font-bold text-gradient-ai uppercase tracking-[0.15em] mb-1.5">
              {lang === 'ar' ? 'تحدي اليوم من الذكاء الاصطناعي' : "Today's AI-curated challenge"}
            </p>
            <h3 className="font-bold text-sm mb-1">{dailyChallengeQuery.data.title}</h3>
            <p className="text-xs text-[#071E2F]/60 leading-relaxed">{dailyChallengeQuery.data.description}</p>
          </motion.div>
        )}

        <div className="flex gap-2.5">
          <button
            onClick={handleShowInsights}
            data-testid="button-assistant-insights"
            className={`flex-1 h-11 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              panel === 'insights' ? 'bg-gradient-ai text-white shadow-sm' : 'glass-card text-[#071E2F]/70'
            }`}
          >
            <Lightbulb className="w-3.5 h-3.5" />
            {lang === 'ar' ? 'نصائح ذكية' : 'Insights'}
          </button>
          <button
            onClick={handleShowRecommendations}
            data-testid="button-assistant-recommendations"
            className={`flex-1 h-11 rounded-2xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              panel === 'recommendations' ? 'bg-gradient-ai text-white shadow-sm' : 'glass-card text-[#071E2F]/70'
            }`}
          >
            <Target className="w-3.5 h-3.5" />
            {lang === 'ar' ? 'وش أسوي بعدين؟' : 'Next best action'}
          </button>
        </div>

        <AnimatePresence>
          {panel === 'insights' && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="flex flex-col gap-2 mt-3">
                {insightsQuery.isFetching ? (
                  <div className="flex justify-center py-6">
                    <Loader2 className="w-5 h-5 animate-spin text-[#A88BE8]" />
                  </div>
                ) : insightsQuery.error ? (
                  <p className="text-xs font-semibold text-red-500 text-center py-4">{describeError(insightsQuery.error)}</p>
                ) : (
                  insightsQuery.data?.insights.map((insight, i) => (
                    <div key={i} className={`rounded-2xl border p-3.5 ${SEVERITY_STYLE[insight.severity] ?? SEVERITY_STYLE.watch}`}>
                      <p className="font-bold text-sm mb-0.5">{insight.title}</p>
                      <p className="text-xs leading-relaxed opacity-90">{insight.message}</p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
          {panel === 'recommendations' && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden">
              <div className="flex flex-col gap-2 mt-3">
                {recommendationsQuery.isFetching ? (
                  <div className="flex justify-center py-6">
                    <Loader2 className="w-5 h-5 animate-spin text-[#A88BE8]" />
                  </div>
                ) : recommendationsQuery.error ? (
                  <p className="text-xs font-semibold text-red-500 text-center py-4">{describeError(recommendationsQuery.error)}</p>
                ) : (
                  recommendationsQuery.data?.recommendations.map((rec, i) => (
                    <div key={i} className="glass-card rounded-2xl p-3.5">
                      <p className="font-bold text-sm mb-0.5">{rec.title}</p>
                      <p className="text-xs text-[#071E2F]/70 leading-relaxed mb-1">{rec.action}</p>
                      <p className="text-[11px] text-[#071E2F]/45 leading-relaxed">{rec.reason}</p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="px-6 flex flex-col gap-3">
        {historyLoading ? (
          <div className="flex justify-center py-10">
            <Loader2 className="w-6 h-6 animate-spin text-[#A88BE8]" />
          </div>
        ) : messages.length === 0 && !pendingUserText ? (
          <div className="flex flex-col items-center justify-center text-center gap-3 py-16">
            <div className="text-4xl">💬</div>
            <p className="text-sm text-[#071E2F]/50 max-w-[220px]">
              {lang === 'ar' ? 'اسأل مساعدك عن أي شي يخص وضعك المالي' : 'Ask your assistant anything about your finances'}
            </p>
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} data-testid={`assistant-message-${m.id}`} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed ${
                  m.role === 'user' ? 'bg-gradient-primary text-white' : 'glass-card text-[#071E2F]'
                }`}
              >
                {isCoachingTrigger(m.content) ? (lang === 'ar' ? 'طلب تحفيز سريع ✨' : 'Requested a quick check-in ✨') : m.content}
              </div>
            </div>
          ))
        )}

        {pendingUserText && (
          <div className="flex justify-end">
            <div className="max-w-[80%] rounded-2xl px-4 py-2.5 text-[13.5px] leading-relaxed bg-gradient-primary text-white opacity-70">
              {pendingUserText}
            </div>
          </div>
        )}
        {isThinking && (
          <div className="flex justify-start">
            <div className="glass-card rounded-2xl px-4 py-3 flex items-center gap-1.5">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="w-1.5 h-1.5 rounded-full bg-[#A88BE8]"
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </div>
        )}
        {errorText && (
          <p className="text-xs font-semibold text-red-500 bg-red-500/10 border border-red-500/20 rounded-xl px-3 py-2 text-center">{errorText}</p>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="sticky bottom-20 z-10 mt-3 px-6 pt-3 pb-1 bg-[#F7F9FC]/95 backdrop-blur-sm">
        <button
          onClick={handleCoaching}
          disabled={isThinking}
          data-testid="button-assistant-coaching"
          className="w-full h-10 rounded-2xl text-xs font-bold text-[#7C5CD6] bg-[#A88BE8]/10 flex items-center justify-center gap-1.5 mb-2.5 disabled:opacity-50"
        >
          <Sparkles className="w-3.5 h-3.5" />
          {lang === 'ar' ? 'تحفيز سريع من المساعد' : 'Quick coaching check-in'}
        </button>
        <div className="flex items-center gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={lang === 'ar' ? 'اكتب رسالتك...' : 'Type your message...'}
            data-testid="input-assistant-message"
            disabled={isThinking}
            className="flex-1 h-12 rounded-2xl bg-white border-[#071E2F]/10 px-4 text-sm focus-visible:ring-[#A88BE8]/40"
          />
          <button
            onClick={handleSend}
            disabled={isThinking || !input.trim()}
            data-testid="button-assistant-send"
            className="w-12 h-12 rounded-2xl bg-gradient-primary flex items-center justify-center shrink-0 disabled:opacity-40 active:scale-[0.95] transition-transform"
          >
            <Send className={`w-4 h-4 text-white ${isRTL ? '-scale-x-100' : ''}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
