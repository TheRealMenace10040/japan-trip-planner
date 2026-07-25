export type EventCategory = 'Food' | 'Transit' | 'Sightseeing' | 'Lodging';

export interface Attachment {
  path: string; // object key within the private "attachments" Supabase Storage bucket
  name: string; // original filename, shown in the UI
}

export interface ItineraryEvent {
  id: string;
  date: string; // 'YYYY-MM-DD'
  start_time: string; // 24h 'HH:MM', used for sorting + display
  end_time: string | null; // 24h 'HH:MM' or null
  title: string;
  location: string | null;
  notes: string | null;
  category: EventCategory;
  end_date: string | null; // 'YYYY-MM-DD', Lodging only — check-out date for a multi-night stay
  attachments: Attachment[];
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
  attachments: Attachment[];
  created_at?: string;
}

export type AppTab = 'itinerary' | 'packing-expenses' | 'map' | 'dice';
