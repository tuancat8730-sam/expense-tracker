'use client';

import { useState, useMemo } from 'react';
import { Expense, ExpenseFilters } from '@/types/expense';
import { ExpenseFilterBar } from './ExpenseFilters';
import { ExpenseItem } from './ExpenseItem';
import { Modal } from '@/components/ui/Modal';
import { ExpenseForm } from './ExpenseForm';
import { exportToCSV } from '@/utils/csv';
import { formatCurrency } from '@/utils/currency';
import { Plus, Download, Trash2, Receipt } from 'lucide-react';
import { isWithinInterval, parseISO } from 'date-fns';

interface Props {
  expenses: Expense[];
  onAdd: (data: Omit<Expense, 'id' | 'createdAt'>) => void;
  onUpdate: (id: string, data: Omit<Expense, 'id' | 'createdAt'>) => void;
  onDelete: (id: string) => void;
  onDeleteMultiple: (ids: string[]) => void;
}

const DEFAULT_FILTERS: ExpenseFilters = {
  search: '',
  category: 'All',
  dateFrom: '',
  dateTo: '',
};

export function ExpenseList({ expenses, onAdd, onUpdate, onDelete, onDeleteMultiple }: Props) {
  const [filters, setFilters] = useState<ExpenseFilters>(DEFAULT_FILTERS);
  const [showAdd, setShowAdd] = useState(false);
  const [editTarget, setEditTarget] = useState<Expense | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      if (filters.search && !e.description.toLowerCase().includes(filters.search.toLowerCase()) && !e.category.toLowerCase().includes(filters.search.toLowerCase())) return false;
      if (filters.category !== 'All' && e.category !== filters.category) return false;
      if (filters.dateFrom && e.date < filters.dateFrom) return false;
      if (filters.dateTo && e.date > filters.dateTo) return false;
      return true;
    });
  }, [expenses, filters]);

  const filteredTotal = useMemo(() => filtered.reduce((s, e) => s + e.amount, 0), [filtered]);

  function handleSelect(id: string, checked: boolean) {
    setSelected((prev) => {
      const next = new Set(prev);
      checked ? next.add(id) : next.delete(id);
      return next;
    });
  }

  function handleSelectAll(checked: boolean) {
    setSelected(checked ? new Set(filtered.map((e) => e.id)) : new Set());
  }

  function handleDeleteSelected() {
    onDeleteMultiple(Array.from(selected));
    setSelected(new Set());
  }

  function handleAdd(data: Omit<Expense, 'id' | 'createdAt'>) {
    onAdd(data);
    setShowAdd(false);
  }

  function handleUpdate(data: Omit<Expense, 'id' | 'createdAt'>) {
    if (editTarget) {
      onUpdate(editTarget.id, data);
      setEditTarget(null);
    }
  }

  const allSelected = filtered.length > 0 && selected.size === filtered.length;

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Expenses</h1>
          <p className="text-sm text-gray-500">
            {filtered.length} expense{filtered.length !== 1 ? 's' : ''} · {formatCurrency(filteredTotal)}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => exportToCSV(filtered)}
            className="flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <Download size={15} />
            Export CSV
          </button>
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 transition-colors"
          >
            <Plus size={15} />
            Add Expense
          </button>
        </div>
      </div>

      {/* Filters */}
      <ExpenseFilterBar filters={filters} onChange={setFilters} />

      {/* Bulk actions */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 rounded-lg bg-indigo-50 border border-indigo-200 px-4 py-2.5">
          <span className="text-sm font-medium text-indigo-700">{selected.size} selected</span>
          <button
            onClick={handleDeleteSelected}
            className="flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm text-red-600 hover:bg-red-50 transition-colors font-medium"
          >
            <Trash2 size={14} />
            Delete selected
          </button>
        </div>
      )}

      {/* List */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Receipt className="text-gray-300 mb-3" size={48} />
          <p className="text-gray-500 font-medium">No expenses found</p>
          <p className="text-sm text-gray-400 mt-1">
            {expenses.length === 0 ? 'Add your first expense to get started' : 'Try adjusting your filters'}
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex items-center gap-2 px-1">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={(e) => handleSelectAll(e.target.checked)}
              className="h-4 w-4 rounded border-gray-300 text-indigo-600"
            />
            <span className="text-xs text-gray-500">Select all</span>
          </div>
          {filtered.map((expense) => (
            <ExpenseItem
              key={expense.id}
              expense={expense}
              onEdit={setEditTarget}
              onDelete={onDelete}
              selected={selected.has(expense.id)}
              onSelect={handleSelect}
            />
          ))}
        </div>
      )}

      {/* Add Modal */}
      <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Add Expense">
        <ExpenseForm onSubmit={handleAdd} onCancel={() => setShowAdd(false)} />
      </Modal>

      {/* Edit Modal */}
      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Expense">
        {editTarget && (
          <ExpenseForm
            initialData={editTarget}
            onSubmit={handleUpdate}
            onCancel={() => setEditTarget(null)}
          />
        )}
      </Modal>
    </div>
  );
}
