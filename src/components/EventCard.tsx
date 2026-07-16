import { useState } from 'react';
import type { ItineraryEvent } from '../types';
import { CATEGORY_STYLE } from '../lib/categories';
import { appleMapsUrl, formatTimeRange } from '../lib/format';

interface Props {
  event: ItineraryEvent;
  onEdit: () => void;
  onDelete: () => void;
}

export function EventCard({ event, onEdit, onDelete }: Props) {
  const [confirming, setConfirming] = useState(false);
  const style = CATEGORY_STYLE[event.category];

  return (
    <div className="rounded-2xl bg-white border border-matcha-100 p-4 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold text-stone-500">
              {formatTimeRange(event.start_time, event.end_time)}
            </span>
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${style.badge}`}>
              <span>{style.icon}</span>
              {event.category}
            </span>
          </div>
          <h3 className="mt-1.5 font-semibold text-stone-800 leading-snug break-words">{event.title}</h3>
          {event.location && (
            <a
              href={appleMapsUrl(event.location)}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-sm text-matcha-700 active:opacity-60"
            >
              📍 {event.location}
            </a>
          )}
          {event.notes && <p className="mt-1.5 text-sm text-stone-500 break-words">{event.notes}</p>}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-2 border-t border-stone-100 pt-2.5">
        {confirming ? (
          <>
            <span className="mr-auto text-xs text-stone-400">Delete this event?</span>
            <button
              onClick={() => setConfirming(false)}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-stone-500 active:bg-stone-100"
            >
              Cancel
            </button>
            <button
              onClick={onDelete}
              className="rounded-lg bg-red-50 px-3 py-1.5 text-xs font-medium text-red-600 active:bg-red-100"
            >
              Delete
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setConfirming(true)}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-stone-400 active:bg-stone-100"
            >
              Delete
            </button>
            <button
              onClick={onEdit}
              className="rounded-lg bg-matcha-50 px-3 py-1.5 text-xs font-medium text-matcha-700 active:bg-matcha-100"
            >
              Edit
            </button>
          </>
        )}
      </div>
    </div>
  );
}
