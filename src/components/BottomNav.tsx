import type { AppTab } from '../types';

const TABS: { key: AppTab; label: string; icon: string }[] = [
  { key: 'itinerary', label: 'Itinerary', icon: '🗓️' },
  { key: 'packing-expenses', label: 'Packing / Expenses', icon: '🎒' },
  { key: 'map', label: 'Map', icon: '🗺️' },
  { key: 'dice', label: 'Dice', icon: '🎲' },
];

interface Props {
  active: AppTab;
  onChange: (tab: AppTab) => void;
}

export function BottomNav({ active, onChange }: Props) {
  return (
    <nav className="shrink-0 border-t border-matcha-100 bg-white/95 backdrop-blur-sm pb-[env(safe-area-inset-bottom)]">
      <div className="flex">
        {TABS.map((tab) => {
          const isActive = tab.key === active;
          return (
            <button
              key={tab.key}
              onClick={() => onChange(tab.key)}
              className={`flex flex-1 flex-col items-center gap-0.5 py-2.5 text-[11px] font-medium ${
                isActive ? 'text-matcha-700' : 'text-stone-400'
              }`}
            >
              <span className="text-lg leading-none">{tab.icon}</span>
              {tab.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
