import React from 'react';
import { Transaction } from '../types';
import { TrendingUp, TrendingDown, AlertCircle, DollarSign } from 'lucide-react';
import { format, subMonths, startOfMonth } from 'date-fns';

interface InsightsPanelProps {
  transactions: Transaction[];
}

export const InsightsPanel: React.FC<InsightsPanelProps> = ({ transactions }) => {
  const calculateInsights = () => {
    const now = new Date();
    const currentMonth = format(now, 'yyyy-MM');
    const lastMonth = format(subMonths(startOfMonth(now), 1), 'yyyy-MM');

    const currentMonthTxns = transactions.filter(t => t.date.startsWith(currentMonth));
    const lastMonthTxns = transactions.filter(t => t.date.startsWith(lastMonth));

    const currentExpenses = currentMonthTxns
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const lastExpenses = lastMonthTxns
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const expenseChange = lastExpenses > 0
      ? ((currentExpenses - lastExpenses) / lastExpenses) * 100
      : 0;

    const categoryTotals: Record<string, number> = {};
    transactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
      });

    const highestCategory = Object.entries(categoryTotals)
      .sort(([, a], [, b]) => b - a)[0];

    const totalIncome = transactions
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + t.amount, 0);

    const totalExpenses = transactions
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + t.amount, 0);

    const savingsRate = totalIncome > 0
      ? ((totalIncome - totalExpenses) / totalIncome) * 100
      : 0;

    const avgDailySpending = currentExpenses / new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();

    return {
      highestCategory: highestCategory ? {
        name: highestCategory[0],
        amount: highestCategory[1],
      } : null,
      monthlyComparison: {
        current: currentExpenses,
        last: lastExpenses,
        change: expenseChange,
      },
      savingsRate,
      avgDailySpending,
    };
  };

  const insights = calculateInsights();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Financial Insights</h3>

      <div className="space-y-4">
        {insights.highestCategory && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-100 dark:border-red-800">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5" />
              <div>
                <h4 className="font-medium text-red-900 dark:text-red-300">Highest Spending Category</h4>
                <p className="text-sm text-red-700 dark:text-red-400 mt-1">
                  You've spent <span className="font-semibold">${insights.highestCategory.amount.toFixed(2)}</span> on{' '}
                  <span className="font-semibold">{insights.highestCategory.name}</span>
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
          <div className="flex items-start gap-3">
            {insights.monthlyComparison.change >= 0 ? (
              <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            ) : (
              <TrendingDown className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
            )}
            <div>
              <h4 className="font-medium text-blue-900 dark:text-blue-300">Monthly Comparison</h4>
              <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">
                This month's spending: <span className="font-semibold">${insights.monthlyComparison.current.toFixed(2)}</span>
                {' '}({insights.monthlyComparison.change >= 0 ? '+' : ''}
                {insights.monthlyComparison.change.toFixed(1)}% vs last month)
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-100 dark:border-green-800">
          <div className="flex items-start gap-3">
            <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-green-900 dark:text-green-300">Savings Rate</h4>
              <p className="text-sm text-green-700 dark:text-green-400 mt-1">
                You're saving <span className="font-semibold">{insights.savingsRate.toFixed(1)}%</span> of your income
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-amber-50 dark:bg-amber-900/20 rounded-lg border border-amber-100 dark:border-amber-800">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-amber-900 dark:text-amber-300">Average Daily Spending</h4>
              <p className="text-sm text-amber-700 dark:text-amber-400 mt-1">
                You're spending an average of{' '}
                <span className="font-semibold">${insights.avgDailySpending.toFixed(2)}</span> per day this month
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
