import { useMemo, useState } from 'react';
import type { Attachment, Expense } from '../types';
import { useTravelers } from '../hooks/useTravelers';
import { yen } from '../lib/format';
import { TRIP_DATES } from '../data/dates';
import { openAttachment } from '../lib/attachments';
import { AttachmentPicker } from './AttachmentPicker';

interface Props {
  expenses: Expense[];
  addExpense: (e: Expense) => void;
  deleteExpense: (id: string) => void;
}

export function ExpenseTracker({ expenses, addExpense, deleteExpense }: Props) {
  const { travelers, rename } = useTravelers();
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState(travelers[0]);
  const [renaming, setRenaming] = useState(false);
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  const total = useMemo(() => expenses.reduce((sum, e) => sum + e.amount_jpy, 0), [expenses]);
  const perPerson = total / 2;

  const paidByTraveler = useMemo(() => {
    const totals = new Map<string, number>();
    for (const e of expenses) totals.set(e.paid_by, (totals.get(e.paid_by) ?? 0) + e.amount_jpy);
    return totals;
  }, [expenses]);

  function submit() {
    const amt = Number(amount);
    if (!label.trim() || !amt || amt <= 0) return;
    addExpense({
      id: crypto.randomUUID(),
      label: label.trim(),
      amount_jpy: Math.round(amt),
      paid_by: paidBy,
      date: TRIP_DATES[0].date,
      attachments,
    });
    setLabel('');
    setAmount('');
    setAttachments([]);
  }

  return (
    <div className="px-4 py-4">
      <div className="rounded-2xl bg-white border border-matcha-100 p-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-stone-700">Total spent</span>
          <button onClick={() => setRenaming((v) => !v)} className="text-xs text-matcha-700 active:opacity-60">
            {renaming ? 'Done' : 'Edit names'}
          </button>
        </div>
        <p className="mt-1 text-2xl font-bold text-stone-800">{yen(total)}</p>
        <p className="text-xs text-stone-400">Even split: {yen(perPerson)} per person</p>

        <div className="mt-3 flex flex-col gap-2">
          {travelers.map((name, i) => {
            const paid = paidByTraveler.get(name) ?? 0;
            const balance = paid - perPerson;
            return (
              <div key={i} className="flex items-center justify-between rounded-xl bg-cream px-3 py-2">
                {renaming ? (
                  <input
                    value={name}
                    onChange={(e) => rename(i as 0 | 1, e.target.value)}
                    className="flex-1 rounded-lg border border-stone-200 bg-white px-2 py-1 text-sm outline-none focus:border-matcha-400"
                  />
                ) : (
                  <span className="text-sm font-medium text-stone-700">{name}</span>
                )}
                <span className={`text-sm font-semibold ${balance >= 0 ? 'text-matcha-700' : 'text-red-500'}`}>
                  {balance >= 0 ? `owed ${yen(balance)}` : `owes ${yen(-balance)}`}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-white border border-matcha-100 p-4">
        <h3 className="text-sm font-semibold text-stone-700">Add expense</h3>
        <div className="mt-2 flex gap-2">
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            placeholder="e.g. Sushi dinner"
            className="flex-[2] rounded-xl border border-stone-200 bg-cream px-3 py-2 text-sm outline-none focus:border-matcha-400"
          />
          <input
            value={amount}
            onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ''))}
            inputMode="numeric"
            placeholder="¥ amount"
            className="flex-1 rounded-xl border border-stone-200 bg-cream px-3 py-2 text-sm outline-none focus:border-matcha-400"
          />
        </div>
        <div className="mt-2 flex gap-2">
          {travelers.map((name) => (
            <button
              key={name}
              onClick={() => setPaidBy(name)}
              className={`flex-1 rounded-xl px-3 py-2 text-sm font-medium ${
                paidBy === name ? 'bg-matcha-600 text-white' : 'bg-cream text-stone-500 border border-stone-200'
              }`}
            >
              {name}
            </button>
          ))}
        </div>
        <AttachmentPicker attachments={attachments} onChange={setAttachments} />
        <button
          onClick={submit}
          className="mt-3 w-full rounded-xl bg-matcha-600 py-2.5 text-sm font-semibold text-white active:bg-matcha-700"
        >
          Add expense
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2">
        {expenses
          .slice()
          .reverse()
          .map((e) => (
            <div key={e.id} className="rounded-xl bg-white border border-matcha-100 px-3.5 py-2.5">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-stone-700">{e.label}</p>
                  <p className="text-xs text-stone-400">Paid by {e.paid_by}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-stone-700">{yen(e.amount_jpy)}</span>
                  <button onClick={() => deleteExpense(e.id)} className="px-1 text-stone-300 active:text-stone-500">
                    ✕
                  </button>
                </div>
              </div>
              {e.attachments.length > 0 && (
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {e.attachments.map((a) => (
                    <button
                      key={a.path}
                      onClick={() => openAttachment(a)}
                      className="max-w-[160px] truncate rounded-full border border-stone-200 bg-cream px-2 py-0.5 text-[11px] text-stone-500 active:opacity-60"
                    >
                      📎 {a.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
      </div>
    </div>
  );
}
