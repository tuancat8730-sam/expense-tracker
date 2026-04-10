'use client';

import { useState, useEffect, useCallback } from 'react';
import { Expense, Category } from '@/types/expense';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'expense-tracker-expenses';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function useExpenses() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setExpenses(JSON.parse(stored));
      }
    } catch {
      // localStorage unavailable or corrupt data
    }
    setIsLoaded(true);
  }, []);

  const persist = useCallback((updated: Expense[]) => {
    setExpenses(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // localStorage unavailable
    }
  }, []);

  const addExpense = useCallback(
    (data: Omit<Expense, 'id' | 'createdAt'>) => {
      const newExpense: Expense = {
        ...data,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      persist([newExpense, ...expenses]);
      return newExpense;
    },
    [expenses, persist]
  );

  const updateExpense = useCallback(
    (id: string, data: Omit<Expense, 'id' | 'createdAt'>) => {
      const updated = expenses.map((e) =>
        e.id === id ? { ...e, ...data } : e
      );
      persist(updated);
    },
    [expenses, persist]
  );

  const deleteExpense = useCallback(
    (id: string) => {
      persist(expenses.filter((e) => e.id !== id));
    },
    [expenses, persist]
  );

  const deleteMultiple = useCallback(
    (ids: string[]) => {
      const idSet = new Set(ids);
      persist(expenses.filter((e) => !idSet.has(e.id)));
    },
    [expenses, persist]
  );

  return {
    expenses,
    isLoaded,
    addExpense,
    updateExpense,
    deleteExpense,
    deleteMultiple,
  };
}
