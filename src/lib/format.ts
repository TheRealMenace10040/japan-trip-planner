import { TRIP_DATES } from '../data/dates';

/** '09:00' -> '9:00 AM' */
export function formatTime(t: string): string {
  const [hStr, mStr] = t.split(':');
  const h = Number(hStr);
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${period}`;
}

export function formatTimeRange(start: string, end: string | null): string {
  return end ? `${formatTime(start)} – ${formatTime(end)}` : formatTime(start);
}

/** '2026-09-15' -> 'Sep 15' (falls back to Intl formatting for dates outside the trip window) */
function formatDateShort(isoDate: string): string {
  const known = TRIP_DATES.find((d) => d.date === isoDate);
  if (known) return known.monthDay;
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

/** ('2026-09-15', '2026-09-18') -> 'Sep 15 – Sep 18' */
export function formatDateRange(start: string, end: string): string {
  return `${formatDateShort(start)} – ${formatDateShort(end)}`;
}

export function appleMapsUrl(query: string): string {
  return `https://maps.apple.com/?q=${encodeURIComponent(query)}`;
}

export function yen(amount: number): string {
  return new Intl.NumberFormat('ja-JP', { style: 'currency', currency: 'JPY' }).format(amount);
}
