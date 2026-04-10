'use client';

import { useExpenseContext } from '@/components/ExpenseProvider';
import { ExpenseList } from '@/components/expenses/ExpenseList';
import { Loader2 } from 'lucide-react';

export default function ExpensesPage() {
  const { expenses, isLoaded, addExpense, updateExpense, deleteExpense, deleteMultiple } = useExpenseContext();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-indigo-600" size={32} />
      </div>
    );
  }

  return (
    <ExpenseList
      expenses={expenses}
      onAdd={addExpense}
      onUpdate={updateExpense}
      onDelete={deleteExpense}
      onDeleteMultiple={deleteMultiple}
    />
  );
}
