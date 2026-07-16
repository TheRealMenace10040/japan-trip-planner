import { useMemo, useState } from 'react';
import type { ItineraryEvent } from '../types';
import { TRIP_DATES } from '../data/dates';
import { DaySelector } from './DaySelector';
import { CATEGORY_STYLE } from '../lib/categories';
import { appleMapsUrl, formatTime } from '../lib/format';

interface Props {
  events: ItineraryEvent[];
}

export function MapView({ events }: Props) {
  const [selectedDate, setSelectedDate] = useState(TRIP_DATES[0].date);

  const pins = useMemo(
    () =>
      events
        .filter((e) => e.date === selectedDate && e.location)
        .sort((a, b) => a.start_time.localeCompare(b.start_time)),
    [events, selectedDate],
  );

  return (
    <div className="flex h-full flex-col">
      <div className="relative h-24 shrink-0 overflow-hidden">
        <img src="/photos/banner-map.svg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-x-4 bottom-2.5">
          <h1 className="text-xl font-bold text-stone-800">Map View</h1>
        </div>
      </div>

      <div className="shrink-0 border-b border-matcha-100 bg-cream">
        <DaySelector selectedDate={selectedDate} onSelect={setSelectedDate} />
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {pins.length === 0 ? (
          <div className="mt-10 flex flex-col items-center text-center text-stone-400">
            <span className="text-3xl">🗺️</span>
            <p className="mt-2 text-sm">No pinned locations for this day yet.</p>
            <p className="text-xs">Add a location to an event in Itinerary.</p>
          </div>
        ) : (
          <ol className="flex flex-col gap-2.5">
            {pins.map((ev, i) => {
              const style = CATEGORY_STYLE[ev.category];
              return (
                <li key={ev.id}>
                  <a
                    href={appleMapsUrl(ev.location!)}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl bg-white border border-matcha-100 p-3.5 active:bg-matcha-50"
                  >
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm text-white ${style.dot}`}>
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[15px] font-medium text-stone-800">{ev.title}</p>
                      <p className="truncate text-xs text-stone-400">
                        {formatTime(ev.start_time)} · {ev.location}
                      </p>
                    </div>
                    <span className="text-stone-300">›</span>
                  </a>
                </li>
              );
            })}
          </ol>
        )}
        <div className="h-6" />
      </div>
    </div>
  );
}
