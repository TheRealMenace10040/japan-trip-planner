// Hardcoded 19-day trip window: Sept 15 – Oct 3, 2026.
const TRIP_START = new Date(2026, 8, 15); // month is 0-indexed: 8 = September
const TRIP_LENGTH_DAYS = 19;

function toISODate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export interface TripDay {
  date: string; // 'YYYY-MM-DD'
  dayNumber: number; // 1-19
  weekday: string; // 'Tue'
  monthDay: string; // 'Sep 15'
}

export const TRIP_DATES: TripDay[] = Array.from({ length: TRIP_LENGTH_DAYS }, (_, i) => {
  const d = new Date(TRIP_START);
  d.setDate(d.getDate() + i);
  return {
    date: toISODate(d),
    dayNumber: i + 1,
    weekday: d.toLocaleDateString('en-US', { weekday: 'short' }),
    monthDay: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  };
});

export const TRIP_START_LABEL = TRIP_DATES[0].monthDay;
export const TRIP_END_LABEL = TRIP_DATES[TRIP_DATES.length - 1].monthDay;
