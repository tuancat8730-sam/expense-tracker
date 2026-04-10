'use client';

import { ExpenseFilters } from '@/types/expense';
import { CATEGORIES } from '@/utils/categories';
import { Search, X } from 'lucide-react';

interface Props {
  filters: ExpenseFilters;
  onChange: (filters: ExpenseFilters) => void;
}

export function ExpenseFilterBar({ filters, onChange }: Props) {
  const set = (partial: Partial<ExpenseFilters>) => onChange({ ...filters, ...partial });
  const hasFilters = filters.search || filters.category !== 'All' || filters.dateFrom || filters.dateTo;

  return (
    <div className="space-y-3">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
        <input
          type="text"
          placeholder="Search expenses..."
          value={filters.search}
          onChange={(e) => set({ search: e.target.value })}
          className="w-full rounded-lg border border-gray-300 pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        {/* Category filter */}
        <select
          value={filters.category}
          onChange={(e) => set({ category: e.target.value as ExpenseFilters['category'] })}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          <option value="All">All Categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        {/* Date range */}
        <div className="flex items-center gap-2">
          <input
            type="date"
            value={filters.dateFrom}
            onChange={(e) => set({ dateFrom: e.target.value })}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <span className="text-gray-400 text-sm">to</span>
          <input
            type="date"
            value={filters.dateTo}
            min={filters.dateFrom}
            onChange={(e) => set({ dateTo: e.target.value })}
            className="rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        {/* Clear */}
        {hasFilters && (
          <button
            onClick={() => onChange({ search: '', category: 'All', dateFrom: '', dateTo: '' })}
            className="flex items-center gap-1 rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
          >
            <X size={14} />
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
