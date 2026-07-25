import { useMemo, useState } from 'react';
import type { ItineraryEvent } from '../types';
import { TRIP_START_LABEL, TRIP_END_LABEL } from '../data/dates';
import { DaySelector } from './DaySelector';
import { EventCard } from './EventCard';
import { EventForm } from './EventForm';

interface Props {
  events: ItineraryEvent[];
  addEvent: (e: ItineraryEvent) => void;
  updateEvent: (id: string, patch: Partial<ItineraryEvent>) => void;
  deleteEvent: (id: string) => void;
  isCloudConnected: boolean;
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export function ItineraryTab({
  events,
  addEvent,
  updateEvent,
  deleteEvent,
  isCloudConnected,
  selectedDate,
  onSelectDate,
}: Props) {
  const [editing, setEditing] = useState<ItineraryEvent | null>(null);
  const [creating, setCreating] = useState(false);

  const dayEvents = useMemo(
    () =>
      events
        .filter((e) => e.date === selectedDate)
        .sort((a, b) => a.start_time.localeCompare(b.start_time)),
    [events, selectedDate],
  );

  return (
    <div className="flex h-full flex-col">
      <div className="relative h-32 shrink-0 overflow-hidden">
        <img src="/photos/hero-japan.svg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent" />
        <div className="absolute inset-x-4 bottom-2.5 flex items-end justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-wider text-white/80">
              {TRIP_START_LABEL} – {TRIP_END_LABEL}
            </p>
            <h1 className="text-xl font-bold text-white drop-shadow-sm">Japan Itinerary</h1>
          </div>
          <span
            className={`mb-0.5 flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-medium backdrop-blur-sm ${
              isCloudConnected ? 'bg-matcha-500/80 text-white' : 'bg-white/80 text-stone-600'
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${isCloudConnected ? 'bg-white' : 'bg-stone-400'}`} />
            {isCloudConnected ? 'Synced' : 'Offline'}
          </span>
        </div>
      </div>

      <div className="shrink-0 border-b border-matcha-100 bg-cream">
        <DaySelector selectedDate={selectedDate} onSelect={onSelectDate} />
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {dayEvents.length === 0 ? (
          <div className="mt-10 flex flex-col items-center text-center text-stone-400">
            <span className="text-3xl">🍃</span>
            <p className="mt-2 text-sm">No events yet for this day.</p>
            <p className="text-xs">Tap the + button to add your first plan.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {dayEvents.map((ev) => (
              <EventCard key={ev.id} event={ev} onEdit={() => setEditing(ev)} onDelete={() => deleteEvent(ev.id)} />
            ))}
          </div>
        )}
        <div className="h-6" />
      </div>

      <button
        onClick={() => setCreating(true)}
        className="absolute bottom-24 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-matcha-600 text-2xl text-white shadow-lg shadow-matcha-900/20 active:bg-matcha-700"
        aria-label="Add event"
      >
        +
      </button>

      {(creating || editing) && (
        <EventForm
          date={selectedDate}
          events={events}
          initial={editing ?? undefined}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSave={(event) => {
            if (editing) updateEvent(event.id, event);
            else addEvent(event);
            setCreating(false);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
