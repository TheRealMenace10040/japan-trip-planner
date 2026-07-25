import { useState } from 'react';

type RollKind = 'coin' | 4 | 6 | 10 | 20;

interface Roll {
  id: string;
  kind: RollKind;
  value: string;
}

const DICE: { kind: RollKind; label: string }[] = [
  { kind: 4, label: 'd4' },
  { kind: 6, label: 'd6' },
  { kind: 10, label: 'd10' },
  { kind: 20, label: 'd20' },
];

function rollKindLabel(kind: RollKind): string {
  return kind === 'coin' ? 'Coin flip' : `d${kind} roll`;
}

export function DiceTab() {
  const [history, setHistory] = useState<Roll[]>([]);
  const [rolling, setRolling] = useState(false);

  const latest = history[0];

  function roll(kind: RollKind) {
    if (rolling) return;
    setRolling(true);
    setTimeout(() => {
      const value = kind === 'coin' ? (Math.random() < 0.5 ? 'Heads' : 'Tails') : String(Math.floor(Math.random() * kind) + 1);
      setHistory((prev) => [{ id: crypto.randomUUID(), kind, value }, ...prev].slice(0, 8));
      setRolling(false);
    }, 300);
  }

  return (
    <div className="flex h-full flex-col">
      <div className="relative h-24 shrink-0 overflow-hidden">
        <img src="/photos/banner-dice.svg" alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-x-4 bottom-2.5">
          <h1 className="text-xl font-bold text-stone-800">Coin & Dice</h1>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        <div className="flex flex-col items-center justify-center rounded-2xl bg-white border border-matcha-100 py-8">
          <span
            className={`text-5xl font-bold text-matcha-700 transition-all duration-150 ${
              rolling ? 'scale-90 opacity-30' : 'scale-100 opacity-100'
            }`}
          >
            {latest ? latest.value : '—'}
          </span>
          <span className="mt-2 text-xs font-medium uppercase tracking-wide text-stone-400">
            {latest ? rollKindLabel(latest.kind) : 'Tap below to roll'}
          </span>
        </div>

        <button
          onClick={() => roll('coin')}
          disabled={rolling}
          className="mt-4 w-full rounded-xl bg-matcha-600 py-3 text-sm font-semibold text-white active:bg-matcha-700 disabled:opacity-50"
        >
          🪙 Flip Coin
        </button>

        <div className="mt-3 grid grid-cols-4 gap-2">
          {DICE.map((d) => (
            <button
              key={d.kind}
              onClick={() => roll(d.kind)}
              disabled={rolling}
              className="rounded-xl border border-matcha-100 bg-white py-3 text-sm font-semibold text-matcha-700 active:bg-matcha-50 disabled:opacity-50"
            >
              🎲 {d.label}
            </button>
          ))}
        </div>

        {history.length > 1 && (
          <div className="mt-6">
            <h3 className="text-xs font-medium text-stone-500">Recent rolls</h3>
            <div className="mt-2 flex flex-col gap-1.5">
              {history.slice(1).map((r) => (
                <div
                  key={r.id}
                  className="flex items-center justify-between rounded-xl bg-white border border-matcha-100 px-3.5 py-2 text-sm"
                >
                  <span className="text-stone-500">{rollKindLabel(r.kind)}</span>
                  <span className="font-semibold text-stone-700">{r.value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
        <div className="h-6" />
      </div>
    </div>
  );
}
