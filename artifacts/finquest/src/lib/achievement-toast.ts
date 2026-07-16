import { toast } from '@/hooks/use-toast';
import type { Achievement } from '@workspace/api-client-react';

// A single decision or habit completion can cross the threshold for more
// than one achievement at once (e.g. setting a journey and completing a
// first challenge both land on the same request). The toast system only
// shows one toast at a time, so multiple unlocks are combined into a single
// notification instead of silently dropping all but the first.
export function notifyNewAchievements(achievements: Achievement[], lang: 'en' | 'ar') {
  if (achievements.length === 0) return;

  if (achievements.length === 1) {
    const a = achievements[0]!;
    toast({
      title: lang === 'ar' ? `${a.emoji} إنجاز جديد!` : `${a.emoji} New achievement!`,
      description: a.title[lang],
    });
    return;
  }

  toast({
    title: lang === 'ar' ? `🏅 ${achievements.length} إنجازات جديدة!` : `🏅 ${achievements.length} new achievements!`,
    description: achievements.map((a) => `${a.emoji} ${a.title[lang]}`).join(lang === 'ar' ? '، ' : ', '),
  });
}
