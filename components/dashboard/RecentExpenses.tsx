'use client';

import { Expense } from '@/types/expense';
import { CategoryBadge } from '@/components/ui/Badge';
import { formatCurrency } from '@/utils/currency';
import { format } from 'date-fns';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface Props {
  expenses: Expense[];
}

export function RecentExpenses({ expenses }: Props) {
  const recent = expenses.slice(0, 5);

  return (
    <div className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700">Recent Expenses</h3>
        <Link
          href="/expenses"
          className="flex items-center gap-1 text-xs text-indigo-600 hover:text-indigo-700 font-medium"
        >
          View all <ArrowRight size={12} />
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="flex items-center justify-center h-[120px] text-gray-400 text-sm">
          No expenses yet
        </div>
      ) : (
        <div className="space-y-3">
          {recent.map((expense) => (
            <div key={expense.id} className="flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <CategoryBadge category={expense.category} showIcon />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{expense.description}</p>
                  <p className="text-xs text-gray-400">{format(new Date(expense.date), 'MMM d')}</p>
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-900 ml-3 shrink-0">
                {formatCurrency(expense.amount)}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
