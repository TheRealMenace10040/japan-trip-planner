import type { EventCategory } from '../types';

export const EVENT_CATEGORIES: EventCategory[] = ['Sightseeing', 'Food', 'Transit', 'Lodging'];

export const CATEGORY_STYLE: Record<EventCategory, { badge: string; dot: string; icon: string }> = {
  Sightseeing: { badge: 'bg-matcha-100 text-matcha-800', dot: 'bg-matcha-500', icon: '⛩️' },
  Food: { badge: 'bg-amber-100 text-amber-800', dot: 'bg-amber-500', icon: '🍜' },
  Transit: { badge: 'bg-sky-100 text-sky-800', dot: 'bg-sky-500', icon: '🚉' },
  Lodging: { badge: 'bg-violet-100 text-violet-800', dot: 'bg-violet-500', icon: '🛏️' },
};
