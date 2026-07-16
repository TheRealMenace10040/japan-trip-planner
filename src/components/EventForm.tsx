import { useState } from 'react';
import type { EventCategory, ItineraryEvent } from '../types';
import { EVENT_CATEGORIES, CATEGORY_STYLE } from '../lib/categories';

interface Props {
  date: string;
  initial?: ItineraryEvent;
  onSave: (event: ItineraryEvent) => void;
  onClose: () => void;
}

export function EventForm({ date, initial, onSave, onClose }: Props) {
  const [title, setTitle] = useState(initial?.title ?? '');
  const [category, setCategory] = useState<EventCategory>(initial?.category ?? 'Sightseeing');
  const [startTime, setStartTime] = useState(initial?.start_time ?? '09:00');
  const [endTime, setEndTime] = useState(initial?.end_time ?? '');
  const [location, setLocation] = useState(initial?.location ?? '');
  const [notes, setNotes] = useState(initial?.notes ?? '');

  const canSave = title.trim().length > 0;

  function handleSave() {
    if (!canSave) return;
    onSave({
      id: initial?.id ?? crypto.randomUUID(),
      date,
      start_time: startTime,
      end_time: endTime || null,
      title: title.trim(),
      location: location.trim() || null,
      notes: notes.trim() || null,
      category,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-stone-900/40" onClick={onClose}>
      <div
        className="w-full max-w-[480px] rounded-t-3xl bg-cream max-h-[88vh] overflow-y-auto pb-[env(safe-area-inset-bottom)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mt-2.5 h-1.5 w-10 rounded-full bg-stone-300" />

        <div className="px-5 pb-6 pt-3">
          <h2 className="text-lg font-semibold text-stone-800">{initial ? 'Edit Event' : 'New Event'}</h2>

          <label className="mt-4 block text-xs font-medium text-stone-500">Category</label>
          <div className="mt-1.5 flex gap-2 flex-wrap">
            {EVENT_CATEGORIES.map((c) => {
              const active = c === category;
              const style = CATEGORY_STYLE[c];
              return (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium border ${
                    active ? `${style.badge} border-transparent` : 'border-stone-200 text-stone-500'
                  }`}
                >
                  {style.icon} {c}
                </button>
              );
            })}
          </div>

          <label className="mt-4 block text-xs font-medium text-stone-500">Title</label>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Fushimi Inari Shrine"
            className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-[15px] text-stone-800 outline-none focus:border-matcha-400"
          />

          <div className="mt-4 flex gap-3">
            <div className="flex-1">
              <label className="block text-xs font-medium text-stone-500">Start time</label>
              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-[15px] text-stone-800 outline-none focus:border-matcha-400"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs font-medium text-stone-500">End time (optional)</label>
              <input
                type="time"
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-[15px] text-stone-800 outline-none focus:border-matcha-400"
              />
            </div>
          </div>

          <label className="mt-4 block text-xs font-medium text-stone-500">Location</label>
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="e.g. Fushimi Inari-taisha, Kyoto"
            className="mt-1.5 w-full rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-[15px] text-stone-800 outline-none focus:border-matcha-400"
          />

          <label className="mt-4 block text-xs font-medium text-stone-500">Notes</label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            placeholder="Reservation info, tips, reminders…"
            className="mt-1.5 w-full resize-none rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-[15px] text-stone-800 outline-none focus:border-matcha-400"
          />

          <div className="mt-6 flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 rounded-xl border border-stone-200 py-3 text-sm font-medium text-stone-500 active:bg-stone-100"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!canSave}
              className="flex-1 rounded-xl bg-matcha-600 py-3 text-sm font-semibold text-white active:bg-matcha-700 disabled:opacity-40"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
