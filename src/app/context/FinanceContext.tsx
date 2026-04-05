import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Transaction, UserRole } from '../types';
import { generateMockData } from '../utils/mockData';

interface FinanceContextType {
  transactions: Transaction[];
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
  updateTransaction: (id: string, transaction: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [userRole, setUserRole] = useState<UserRole>('viewer');

  useEffect(() => {
    const storedData = localStorage.getItem('financeData');
    const storedRole = localStorage.getItem('userRole') as UserRole;

    if (storedData) {
      setTransactions(JSON.parse(storedData));
    } else {
      const mockData = generateMockData();
      setTransactions(mockData);
      localStorage.setItem('financeData', JSON.stringify(mockData));
    }

    if (storedRole) {
      setUserRole(storedRole);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('financeData', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('userRole', userRole);
  }, [userRole]);

  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString(),
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const updateTransaction = (id: string, updatedFields: Partial<Transaction>) => {
    setTransactions(transactions.map(t =>
      t.id === id ? { ...t, ...updatedFields } : t
    ));
  };

  const deleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        userRole,
        setUserRole,
        addTransaction,
        updateTransaction,
        deleteTransaction,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
