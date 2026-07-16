import { useState } from 'react';
import type { Expense, PackingItem } from '../types';
import { PackingList } from './PackingList';
import { ExpenseTracker } from './ExpenseTracker';

interface Props {
  packing: PackingItem[];
  addPacking: (i: PackingItem) => void;
  updatePacking: (id: string, patch: Partial<PackingItem>) => void;
  deletePacking: (id: string) => void;

  expenses: Expense[];
  addExpense: (e: Expense) => void;
  deleteExpense: (id: string) => void;
}

type SubTab = 'packing' | 'expenses';

export function PackingExpensesTab(props: Props) {
  const [sub, setSub] = useState<SubTab>('packing');
  const banner = sub === 'packing' ? '/photos/banner-packing.svg' : '/photos/banner-expenses.svg';

  return (
    <div className="flex h-full flex-col">
      <div className="relative h-24 shrink-0 overflow-hidden">
        <img src={banner} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-x-4 bottom-2.5">
          <h1 className="text-xl font-bold text-stone-800">{sub === 'packing' ? 'Packing List' : 'Expenses'}</h1>
        </div>
      </div>

      <div className="shrink-0 border-b border-matcha-100 bg-cream px-4 py-2.5">
        <div className="flex rounded-xl bg-white p-1 border border-matcha-100">
          <button
            onClick={() => setSub('packing')}
            className={`flex-1 rounded-lg py-1.5 text-sm font-medium transition-colors ${
              sub === 'packing' ? 'bg-matcha-600 text-white' : 'text-stone-500'
            }`}
          >
            Packing
          </button>
          <button
            onClick={() => setSub('expenses')}
            className={`flex-1 rounded-lg py-1.5 text-sm font-medium transition-colors ${
              sub === 'expenses' ? 'bg-matcha-600 text-white' : 'text-stone-500'
            }`}
          >
            Expenses
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {sub === 'packing' ? (
          <PackingList
            items={props.packing}
            addItem={props.addPacking}
            updateItem={props.updatePacking}
            deleteItem={props.deletePacking}
          />
        ) : (
          <ExpenseTracker expenses={props.expenses} addExpense={props.addExpense} deleteExpense={props.deleteExpense} />
        )}
        <div className="h-6" />
      </div>
    </div>
  );
}
