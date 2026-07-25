import type { Expense, ItineraryEvent, PackingItem } from '../types';
import { TRIP_DATES } from './dates';

function id(): string {
  return crypto.randomUUID();
}

const day1 = TRIP_DATES[0].date;
const day2 = TRIP_DATES[1].date;
const day3 = TRIP_DATES[2].date;

// Seed data shown the very first time the app runs (no localStorage, no
// Supabase). Everything here is fully editable/deletable — it just proves
// the itinerary board isn't empty on first launch.
export const MOCK_EVENTS: ItineraryEvent[] = [
  {
    id: id(),
    date: day1,
    start_time: '15:30',
    end_time: '17:00',
    title: 'Land at Narita (NRT) & clear immigration',
    location: 'Narita International Airport',
    notes: 'Grab pocket wifi / IC card at the arrivals hall before the train.',
    category: 'Transit',
    end_date: null,
    attachments: [],
  },
  {
    id: id(),
    date: day1,
    start_time: '18:30',
    end_time: null,
    title: 'Check in — Shinjuku hotel',
    location: 'Shinjuku, Tokyo',
    notes: null,
    category: 'Lodging',
    end_date: day3,
    attachments: [],
  },
  {
    id: id(),
    date: day1,
    start_time: '20:00',
    end_time: '21:30',
    title: 'Ramen Street',
    location: 'Tokyo Station Ramen Street',
    notes: 'Jet-lag dinner, expect a short queue.',
    category: 'Food',
    end_date: null,
    attachments: [],
  },
  {
    id: id(),
    date: day2,
    start_time: '09:00',
    end_time: '11:00',
    title: 'Shinjuku Gyoen National Garden',
    location: 'Shinjuku Gyoen',
    notes: 'Entry is cash or IC card, ¥500.',
    category: 'Sightseeing',
    end_date: null,
    attachments: [],
  },
  {
    id: id(),
    date: day2,
    start_time: '13:00',
    end_time: '14:00',
    title: 'Ichiran Shibuya',
    location: 'Shibuya',
    notes: null,
    category: 'Food',
    end_date: null,
    attachments: [],
  },
  {
    id: id(),
    date: day2,
    start_time: '15:00',
    end_time: '17:00',
    title: 'Shibuya Sky + Crossing',
    location: 'Shibuya Sky',
    notes: 'Book sunset slot in advance.',
    category: 'Sightseeing',
    end_date: null,
    attachments: [],
  },
  {
    id: id(),
    date: day3,
    start_time: '08:30',
    end_time: '10:00',
    title: 'Senso-ji Temple',
    location: 'Asakusa',
    notes: 'Go early to beat the crowds.',
    category: 'Sightseeing',
    end_date: null,
    attachments: [],
  },
];

export const MOCK_PACKING: PackingItem[] = [
  { id: id(), category: 'Documents', label: 'Passport', packed: false },
  { id: id(), category: 'Documents', label: 'Travel insurance printout', packed: false },
  { id: id(), category: 'Documents', label: 'JR Pass / IC card', packed: false },
  { id: id(), category: 'Electronics', label: 'Phone charger', packed: false },
  { id: id(), category: 'Electronics', label: 'Portable power bank', packed: false },
  { id: id(), category: 'Electronics', label: 'Universal plug adapter (Type A)', packed: false },
  { id: id(), category: 'Toiletries', label: 'Toothbrush & toothpaste', packed: false },
  { id: id(), category: 'Toiletries', label: 'Sunscreen', packed: false },
  { id: id(), category: 'Clothes', label: 'Comfortable walking shoes', packed: false },
  { id: id(), category: 'Clothes', label: 'Light rain jacket', packed: false },
];

export const MOCK_EXPENSES: Expense[] = [
  {
    id: id(),
    label: 'Pocket wifi rental (19 days)',
    amount_jpy: 8500,
    paid_by: 'Traveler 1',
    date: day1,
    attachments: [],
  },
];
