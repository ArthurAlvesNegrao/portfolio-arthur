import type { DateRange } from '@/types/content';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2025-08" → "Aug 2025", "2024" → "2024". */
export function formatYearMonth(value: string): string {
  const [year, month] = value.split('-');
  if (!month) return year ?? value;
  const label = MONTHS[Number(month) - 1];
  return label ? `${label} ${year}` : value;
}

/**
 * Formats a DateRange for display. An open range reads "Present"; a range
 * whose end is in the future (an expected graduation) is marked
 * "(expected)" so it is never mistaken for a completed date.
 */
export function formatPeriod(period: DateRange, now: Date = new Date()): string {
  const start = formatYearMonth(period.start);
  if (!period.end) return `${start} — Present`;
  const end = formatYearMonth(period.end);
  const [endYear, endMonth] = period.end.split('-').map(Number);
  const endDate = new Date(endYear ?? 0, (endMonth ?? 12) - 1, 1);
  const expected = endDate > now ? ' (expected)' : '';
  if (start === end) return start;
  return `${start} — ${end}${expected}`;
}
