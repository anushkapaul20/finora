import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Transaction } from '../types';
import { format, subMonths, startOfMonth } from 'date-fns';

interface BalanceTrendChartProps {
  transactions: Transaction[];
}

export const BalanceTrendChart: React.FC<BalanceTrendChartProps> = ({ transactions }) => {
  const calculateBalanceData = () => {
    const now = new Date();
    const monthsData: { month: string; monthKey: string; balance: number; income: number; expenses: number }[] = [];

    // Get last 6 months
    for (let i = 5; i >= 0; i--) {
      const monthDate = subMonths(startOfMonth(now), i);
      const monthKey = format(monthDate, 'yyyy-MM');
      const monthLabel = format(monthDate, 'MMM yy');

      const monthTransactions = transactions.filter(t => t.date.startsWith(monthKey));
      const income = monthTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      const expenses = monthTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      const balance = income - expenses;

      monthsData.push({
        monthKey,
        month: monthLabel,
        balance: Math.round(balance * 100) / 100,
        income: Math.round(income * 100) / 100,
        expenses: Math.round(expenses * 100) / 100,
      });
    }

    return monthsData;
  };

  const data = calculateBalanceData();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Balance Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" className="dark:opacity-20" />
          <XAxis dataKey="month" stroke="#6b7280" className="dark:stroke-gray-400" />
          <YAxis stroke="#6b7280" className="dark:stroke-gray-400" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(31, 41, 55, 0.95)',
              border: '1px solid #374151',
              borderRadius: '8px',
              padding: '12px',
              color: '#f3f4f6'
            }}
            formatter={(value: number) => `$${value.toFixed(2)}`}
          />
          <Legend />
          <Line
            key="income-line"
            type="monotone"
            dataKey="income"
            stroke="#10b981"
            strokeWidth={2}
            dot={{ fill: '#10b981', r: 4 }}
            name="Income"
          />
          <Line
            key="expenses-line"
            type="monotone"
            dataKey="expenses"
            stroke="#ef4444"
            strokeWidth={2}
            dot={{ fill: '#ef4444', r: 4 }}
            name="Expenses"
          />
          <Line
            key="balance-line"
            type="monotone"
            dataKey="balance"
            stroke="#06b6d4"
            strokeWidth={3}
            dot={{ fill: '#06b6d4', r: 5 }}
            name="Net Balance"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
