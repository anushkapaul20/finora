import { Transaction } from '../types';

export const generateMockData = (): Transaction[] => {
  const categories = {
    income: ['Salary', 'Freelance', 'Investment'] as const,
    expense: ['Food', 'Transportation', 'Entertainment', 'Shopping', 'Bills', 'Healthcare', 'Other'] as const,
  };

  const descriptions = {
    Salary: ['Monthly Salary', 'Bonus Payment'],
    Freelance: ['Client Project', 'Consulting Work', 'Design Project'],
    Investment: ['Stock Dividend', 'Interest Income'],
    Food: ['Grocery Store', 'Restaurant', 'Coffee Shop', 'Delivery'],
    Transportation: ['Gas Station', 'Uber', 'Public Transit', 'Parking'],
    Entertainment: ['Netflix', 'Cinema', 'Concert', 'Gaming'],
    Shopping: ['Amazon', 'Clothing Store', 'Electronics', 'Home Decor'],
    Bills: ['Electricity', 'Internet', 'Phone', 'Rent', 'Insurance'],
    Healthcare: ['Pharmacy', 'Doctor Visit', 'Gym Membership'],
    Other: ['Gift', 'Donation', 'Miscellaneous'],
  };

  const transactions: Transaction[] = [];
  const now = new Date();

  // Generate transactions for the last 6 months
  for (let i = 0; i < 120; i++) {
    const isIncome = Math.random() < 0.2; // 20% chance of income
    const type = isIncome ? 'income' : 'expense';
    const categoryList = categories[type];
    const category = categoryList[Math.floor(Math.random() * categoryList.length)];

    const descList = descriptions[category];
    const description = descList[Math.floor(Math.random() * descList.length)];

    // Generate amount based on type
    let amount: number;
    if (isIncome) {
      amount = category === 'Salary'
        ? 5000 + Math.random() * 2000
        : 500 + Math.random() * 2000;
    } else {
      amount = category === 'Bills' || category === 'Shopping'
        ? 50 + Math.random() * 500
        : 10 + Math.random() * 200;
    }

    // Generate random date within last 6 months
    const daysAgo = Math.floor(Math.random() * 180);
    const date = new Date(now);
    date.setDate(date.getDate() - daysAgo);

    transactions.push({
      id: `txn_${Date.now()}_${i}_${Math.random().toString(36).substr(2, 9)}`,
      date: date.toISOString().split('T')[0],
      amount: Math.round(amount * 100) / 100,
      category,
      type,
      description,
      status: Math.random() > 0.1 ? 'completed' : Math.random() > 0.5 ? 'pending' : 'cancelled',
    });
  }

  return transactions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};
