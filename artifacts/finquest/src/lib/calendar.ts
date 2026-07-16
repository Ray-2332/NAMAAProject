// Small date helpers shared by the Streak and Calendar screens. Month
// boundaries are computed in UTC to match the backend's day-boundary
// semantics (GET /progress/calendar buckets by UTC calendar day, same as
// the streak's todayUtc() on the server).

const MONTHS_EN = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];
const MONTHS_AR = [
  'يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو',
  'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر',
];
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const WEEKDAYS_AR = ['أحد', 'اثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت'];

export function todayUtcStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function monthKeyUtc(date: Date): string {
  return `${date.getUTCFullYear()}-${String(date.getUTCMonth() + 1).padStart(2, '0')}`;
}

export function addMonthsUtc(date: Date, delta: number): Date {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + delta, 1));
}

export function monthLabel(date: Date, lang: 'en' | 'ar'): string {
  const names = lang === 'ar' ? MONTHS_AR : MONTHS_EN;
  return `${names[date.getUTCMonth()]} ${date.getUTCFullYear()}`;
}

export function weekdayLabels(lang: 'en' | 'ar'): string[] {
  return lang === 'ar' ? WEEKDAYS_AR : WEEKDAYS_EN;
}

/** 0 (Sun) - 6 (Sat) for the 1st of the given UTC month. */
export function firstWeekdayOfMonthUtc(date: Date): number {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1)).getUTCDay();
}
