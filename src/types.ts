export type EventCategory = 'Food' | 'Transit' | 'Sightseeing' | 'Lodging';

export interface ItineraryEvent {
  id: string;
  date: string; // 'YYYY-MM-DD'
  start_time: string; // 24h 'HH:MM', used for sorting + display
  end_time: string | null; // 24h 'HH:MM' or null
  title: string;
  location: string | null;
  notes: string | null;
  category: EventCategory;
  created_at?: string;
}

export type PackingCategory = 'Toiletries' | 'Electronics' | 'Documents' | 'Clothes';

export interface PackingItem {
  id: string;
  category: PackingCategory;
  label: string;
  packed: boolean;
  created_at?: string;
}

export interface Traveler {
  id: string;
  name: string;
}

export interface Expense {
  id: string;
  label: string;
  amount_jpy: number;
  paid_by: string;
  date: string;
  created_at?: string;
}

export type AppTab = 'itinerary' | 'packing-expenses' | 'map';
