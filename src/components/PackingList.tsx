import { useState } from 'react';
import type { PackingCategory, PackingItem } from '../types';

const CATEGORIES: PackingCategory[] = ['Documents', 'Electronics', 'Toiletries', 'Clothes'];

interface Props {
  items: PackingItem[];
  addItem: (item: PackingItem) => void;
  updateItem: (id: string, patch: Partial<PackingItem>) => void;
  deleteItem: (id: string) => void;
}

export function PackingList({ items, addItem, updateItem, deleteItem }: Props) {
  const packed = items.filter((i) => i.packed).length;
  const pct = items.length ? Math.round((packed / items.length) * 100) : 0;

  return (
    <div className="px-4 py-4">
      <div className="rounded-2xl bg-white border border-matcha-100 p-4">
        <div className="flex items-baseline justify-between">
          <span className="text-sm font-semibold text-stone-700">Packing progress</span>
          <span className="text-sm text-matcha-700">
            {packed}/{items.length}
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-matcha-100">
          <div className="h-full rounded-full bg-matcha-500 transition-all" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-4">
        {CATEGORIES.map((cat) => (
          <PackingSection
            key={cat}
            category={cat}
            items={items.filter((i) => i.category === cat)}
            onAdd={(label) => addItem({ id: crypto.randomUUID(), category: cat, label, packed: false })}
            onToggle={(id, packed) => updateItem(id, { packed })}
            onDelete={deleteItem}
          />
        ))}
      </div>
    </div>
  );
}

function PackingSection({
  category,
  items,
  onAdd,
  onToggle,
  onDelete,
}: {
  category: PackingCategory;
  items: PackingItem[];
  onAdd: (label: string) => void;
  onToggle: (id: string, packed: boolean) => void;
  onDelete: (id: string) => void;
}) {
  const [draft, setDraft] = useState('');

  function submit() {
    const label = draft.trim();
    if (!label) return;
    onAdd(label);
    setDraft('');
  }

  return (
    <div className="rounded-2xl bg-white border border-matcha-100 p-4">
      <h3 className="text-sm font-semibold text-stone-700">{category}</h3>
      <ul className="mt-2 flex flex-col divide-y divide-stone-100">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3 py-2">
            <button
              onClick={() => onToggle(item.id, !item.packed)}
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 text-[11px] text-white ${
                item.packed ? 'border-matcha-500 bg-matcha-500' : 'border-stone-300'
              }`}
              aria-label={item.packed ? 'Mark as not packed' : 'Mark as packed'}
            >
              {item.packed && '✓'}
            </button>
            <span className={`flex-1 text-[15px] ${item.packed ? 'text-stone-400 line-through' : 'text-stone-700'}`}>
              {item.label}
            </span>
            <button onClick={() => onDelete(item.id)} className="px-1 text-stone-300 active:text-stone-500">
              ✕
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-2 flex gap-2">
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder={`Add to ${category.toLowerCase()}…`}
          className="flex-1 rounded-xl border border-stone-200 bg-cream px-3 py-2 text-sm outline-none focus:border-matcha-400"
        />
        <button onClick={submit} className="rounded-xl bg-matcha-50 px-3 py-2 text-sm font-medium text-matcha-700 active:bg-matcha-100">
          Add
        </button>
      </div>
    </div>
  );
}
