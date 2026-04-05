import React from 'react';
import { UserRole } from '../types';
import { useFinance } from '../context/FinanceContext';
import { Eye, Shield } from 'lucide-react';

export const RoleSwitcher: React.FC = () => {
  const { userRole, setUserRole } = useFinance();

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-1 flex items-center gap-1">
      <button
        onClick={() => setUserRole('viewer')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
          userRole === 'viewer'
            ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
            : 'bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
      >
        <Eye className="w-4 h-4" />
        Viewer
      </button>
      <button
        onClick={() => setUserRole('admin')}
        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
          userRole === 'admin'
            ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
            : 'bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
        }`}
      >
        <Shield className="w-4 h-4" />
        Admin
      </button>
    </div>
  );
};
