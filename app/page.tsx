'use client';

import { useExpenseContext } from '@/components/ExpenseProvider';
import { SummaryCards } from '@/components/dashboard/SummaryCards';
import { SpendingChart } from '@/components/dashboard/SpendingChart';
import { CategoryChart } from '@/components/dashboard/CategoryChart';
import { RecentExpenses } from '@/components/dashboard/RecentExpenses';
import { computeStats, getMonthlyData, getCategoryData } from '@/utils/stats';
import { exportExpensesAsCsv } from '@/utils/exportCsv';
import { Loader2, Download } from 'lucide-react';

export default function DashboardPage() {
  const { expenses, isLoaded } = useExpenseContext();

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="animate-spin text-indigo-600" size={32} />
      </div>
    );
  }

  const stats = computeStats(expenses);
  const monthlyData = getMonthlyData(expenses);
  const categoryData = getCategoryData(expenses);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-0.5">Your financial overview</p>
        </div>
        <button
          onClick={() => exportExpensesAsCsv(expenses)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors"
        >
          <Download size={16} />
          Export Data
        </button>
      </div>

      <SummaryCards stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SpendingChart data={monthlyData} />
        <CategoryChart data={categoryData} />
      </div>

      <RecentExpenses expenses={expenses} />
    </div>
  );
}
