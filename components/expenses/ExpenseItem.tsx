'use client';

import { Expense } from '@/types/expense';
import { CategoryBadge } from '@/components/ui/Badge';
import { formatCurrency } from '@/utils/currency';
import { format } from 'date-fns';
import { Pencil, Trash2 } from 'lucide-react';

interface Props {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  selected: boolean;
  onSelect: (id: string, checked: boolean) => void;
}

export function ExpenseItem({ expense, onEdit, onDelete, selected, onSelect }: Props) {
  return (
    <div className={`flex items-center gap-3 p-4 rounded-xl border transition-colors ${selected ? 'border-indigo-300 bg-indigo-50' : 'border-gray-100 bg-white hover:border-gray-200'}`}>
      <input
        type="checkbox"
        checked={selected}
        onChange={(e) => onSelect(expense.id, e.target.checked)}
        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-medium text-gray-900 text-sm truncate">{expense.description}</span>
          <CategoryBadge category={expense.category} />
        </div>
        <p className="text-xs text-gray-500 mt-0.5">
          {format(new Date(expense.date), 'MMM d, yyyy')}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="font-semibold text-gray-900">{formatCurrency(expense.amount)}</span>
        <button
          onClick={() => onEdit(expense)}
          className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-indigo-600 transition-colors"
          title="Edit"
        >
          <Pencil size={14} />
        </button>
        <button
          onClick={() => onDelete(expense.id)}
          className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600 transition-colors"
          title="Delete"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
