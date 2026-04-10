'use client';

import { SummaryStats } from '@/types/expense';
import { CATEGORY_ICONS } from '@/utils/categories';
import { formatCurrency } from '@/utils/currency';
import { TrendingUp, TrendingDown, Wallet, BarChart2, Receipt, Tag } from 'lucide-react';

interface Props {
  stats: SummaryStats;
}

export function SummaryCards({ stats }: Props) {
  const monthChange = stats.totalLastMonth > 0
    ? ((stats.totalThisMonth - stats.totalLastMonth) / stats.totalLastMonth) * 100
    : null;

  const cards = [
    {
      title: 'Total Spending',
      value: formatCurrency(stats.totalAllTime),
      sub: `${stats.expenseCount} expense${stats.expenseCount !== 1 ? 's' : ''}`,
      icon: <Wallet size={20} />,
      color: 'bg-indigo-50 text-indigo-600',
    },
    {
      title: 'This Month',
      value: formatCurrency(stats.totalThisMonth),
      sub: monthChange !== null
        ? `${monthChange >= 0 ? '+' : ''}${monthChange.toFixed(1)}% vs last month`
        : 'No data for comparison',
      icon: monthChange !== null && monthChange < 0
        ? <TrendingDown size={20} />
        : <TrendingUp size={20} />,
      color: monthChange !== null && monthChange < 0
        ? 'bg-green-50 text-green-600'
        : 'bg-orange-50 text-orange-600',
      subColor: monthChange !== null
        ? monthChange < 0 ? 'text-green-600' : 'text-orange-600'
        : undefined,
    },
    {
      title: 'Last Month',
      value: formatCurrency(stats.totalLastMonth),
      sub: 'Previous month total',
      icon: <BarChart2 size={20} />,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      title: 'Avg per Expense',
      value: formatCurrency(stats.avgExpense),
      sub: stats.topCategory
        ? `Top: ${CATEGORY_ICONS[stats.topCategory]} ${stats.topCategory}`
        : 'No expenses yet',
      icon: <Receipt size={20} />,
      color: 'bg-pink-50 text-pink-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <div key={card.title} className="rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-gray-500">{card.title}</p>
            <div className={`rounded-xl p-2 ${card.color}`}>{card.icon}</div>
          </div>
          <p className="text-2xl font-bold text-gray-900">{card.value}</p>
          <p className={`text-xs mt-1 ${card.subColor ?? 'text-gray-400'}`}>{card.sub}</p>
        </div>
      ))}
    </div>
  );
}
