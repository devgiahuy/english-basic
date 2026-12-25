import type { ReviewCard, ReviewState, ReviewCatalog, DailyReviews, ReviewOutcome } from '@english-checkpoint/shared';
import type { VocabularyCard } from '@english-checkpoint/shared';

export const vietnamTimeZone = 'Asia/Ho_Chi_Minh';
const formatter = new Intl.DateTimeFormat('en-CA', { timeZone: vietnamTimeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
export function vietnamDate(value: Date | string = new Date()) {
  const parts = formatter.formatToParts(new Date(value));
  const part = (type: string) => parts.find(p => p.type === type)!.value;
  return [part('year'), part('month'), part('day')].join('-');
}
export function addDays(date: string, days: number) {
  const d = new Date(date + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
export const vietnamMidnight = (date: string) => new Date(date + 'T00:00:00+07:00').toISOString();

export function reviewStatus(state: ReviewState | null, today: string): ReviewCard['status'] {
  if (!state) return 'new';
  if (state.stage === 4) return 'mastered';
  return state.due_at && vietnamDate(state.due_at) <= today ? 'due' : 'scheduled';
}

export function summarizeCards(cards: VocabularyCard[], states: ReviewState[], today: string) {
  const map = new Map(states.map(state => [state.card_id, state]));
  const counts: ReviewCatalog['counts'] = { new: 0, due: 0, scheduled: 0, mastered: 0 };
  const rows = cards.map(card => {
    const state = map.get(card.id) ?? null;
    const status = reviewStatus(state, today);
    counts[status]++;
    return { ...card, state, status };
  });
  return { cards: rows, counts };
}

export function summarizeActivity(events: { reviewed_at: string; outcome: ReviewOutcome }[], today: string): DailyReviews[] {
  const days = Array.from({ length: 7 }, (_n, i) => ({ date: addDays(today, i - 6), remembered: 0, again: 0 }));
  const byDate = new Map(days.map(day => [day.date, day]));
  for (const event of events) {
    const day = byDate.get(vietnamDate(event.reviewed_at));
    if (day) day[event.outcome]++;
  }
  return days;
}
