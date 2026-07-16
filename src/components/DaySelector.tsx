import { useEffect, useRef } from 'react';
import { TRIP_DATES } from '../data/dates';

interface Props {
  selectedDate: string;
  onSelect: (date: string) => void;
}

export function DaySelector({ selectedDate, onSelect }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [selectedDate]);

  return (
    <div
      ref={scrollerRef}
      className="flex gap-2 overflow-x-auto px-4 py-3 snap-x snap-mandatory scrollbar-none"
    >
      {TRIP_DATES.map((d) => {
        const active = d.date === selectedDate;
        return (
          <button
            key={d.date}
            ref={active ? activeRef : undefined}
            onClick={() => onSelect(d.date)}
            className={`flex shrink-0 snap-center flex-col items-center rounded-2xl px-3 py-2 min-w-[58px] transition-colors ${
              active ? 'bg-matcha-600 text-white shadow-sm' : 'bg-white text-stone-500 border border-matcha-100'
            }`}
          >
            <span className="text-[10px] font-medium uppercase tracking-wide opacity-80">{d.weekday}</span>
            <span className="text-sm font-semibold">{d.monthDay}</span>
            <span className={`mt-0.5 text-[10px] ${active ? 'text-matcha-100' : 'text-stone-400'}`}>
              Day {d.dayNumber}
            </span>
          </button>
        );
      })}
    </div>
  );
}
