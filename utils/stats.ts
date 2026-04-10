import { Expense, SummaryStats, Category } from '@/types/expense';
import { format, startOfMonth, endOfMonth, subMonths, isWithinInterval } from 'date-fns';

export function computeStats(expenses: Expense[]): SummaryStats {
  const now = new Date();
  const thisMonthStart = startOfMonth(now);
  const thisMonthEnd = endOfMonth(now);
  const lastMonthStart = startOfMonth(subMonths(now, 1));
  const lastMonthEnd = endOfMonth(subMonths(now, 1));

  const totalAllTime = expenses.reduce((sum, e) => sum + e.amount, 0);

  const thisMonthExpenses = expenses.filter((e) =>
    isWithinInterval(new Date(e.date), { start: thisMonthStart, end: thisMonthEnd })
  );
  const totalThisMonth = thisMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

  const lastMonthExpenses = expenses.filter((e) =>
    isWithinInterval(new Date(e.date), { start: lastMonthStart, end: lastMonthEnd })
  );
  const totalLastMonth = lastMonthExpenses.reduce((sum, e) => sum + e.amount, 0);

  const categoryTotals = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  const topCategory = Object.keys(categoryTotals).length
    ? (Object.entries(categoryTotals).sort(([, a], [, b]) => b - a)[0][0] as Category)
    : null;

  const avgExpense = expenses.length ? totalAllTime / expenses.length : 0;

  return {
    totalAllTime,
    totalThisMonth,
    totalLastMonth,
    topCategory,
    expenseCount: expenses.length,
    avgExpense,
  };
}

export function getMonthlyData(expenses: Expense[], months = 6) {
  const result = [];
  const now = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const date = subMonths(now, i);
    const start = startOfMonth(date);
    const end = endOfMonth(date);
    const monthExpenses = expenses.filter((e) =>
      isWithinInterval(new Date(e.date), { start, end })
    );
    result.push({
      month: format(date, 'MMM yy'),
      total: monthExpenses.reduce((sum, e) => sum + e.amount, 0),
    });
  }

  return result;
}

export function getCategoryData(expenses: Expense[]) {
  const totals = expenses.reduce<Record<string, number>>((acc, e) => {
    acc[e.category] = (acc[e.category] || 0) + e.amount;
    return acc;
  }, {});

  return Object.entries(totals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
}
