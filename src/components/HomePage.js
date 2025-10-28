import React, { useState, useEffect } from 'react';
import PieChartComponent from './PieChartComponent';
import ExpenseList from './ExpenseList';
import AddExpenseForm from './AddExpenseForm';
import CategorySummary from './CategorySummary';

const HomePage = ({ user, onLogout }) => {
  const [expenses, setExpenses] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);

  // Load data from localStorage on component mount
  useEffect(() => {
    const savedExpenses = localStorage.getItem('expenses');
    const savedBudgets = localStorage.getItem('budgets');
    
    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
    
    if (savedBudgets) {
      setBudgets(JSON.parse(savedBudgets));
    } else {
      // Initialize with default budgets
      const defaultBudgets = [
        { id: 1, category: 'Transportation', allocated: 500, description: 'Car, gas, public transport' },
        { id: 2, category: 'Entertainment', allocated: 200, description: 'Movies, games, subscriptions' },
        { id: 3, category: 'Food', allocated: 400, description: 'Groceries and dining out' },
        { id: 4, category: 'Personal', allocated: 300, description: 'Shopping and personal care' }
      ];
      setBudgets(defaultBudgets);
      localStorage.setItem('budgets', JSON.stringify(defaultBudgets));
    }
  }, []);

  // Save expenses to localStorage whenever expenses change
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses));
  }, [expenses]);

  // Save budgets to localStorage whenever budgets change
  useEffect(() => {
    localStorage.setItem('budgets', JSON.stringify(budgets));
  }, [budgets]);

  const handleSaveExpense = (expense) => {
    if (editingExpense) {
      setExpenses(expenses.map(e => e.id === expense.id ? expense : e));
      setEditingExpense(null);
    } else {
      setExpenses([...expenses, expense]);
    }
  };

  const handleEditExpense = (expense) => {
    setEditingExpense(expense);
    setIsFormOpen(true);
  };

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const handleDeleteBudget = (id) => {
    setBudgets(budgets.filter(b => b.id !== id));
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingExpense(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <h1 className="text-2xl font-bold text-gray-900">Budget Tracker</h1>
            <div className="flex items-center gap-4">
              <span className="text-gray-600">Welcome, {user.username}!</span>
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Chart and Summary */}
          <div className="lg:col-span-1 space-y-8">
            <PieChartComponent expenses={expenses} />
            <CategorySummary 
              budgets={budgets} 
              expenses={expenses} 
              onDeleteBudget={handleDeleteBudget}
            />
          </div>

          {/* Right Column - Expense List */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-2">Recent Expenses</h2>
              <p className="text-gray-600">Track and manage your spending</p>
            </div>
            
            {expenses.length > 0 ? (
              <ExpenseList
                expenses={expenses}
                onEdit={handleEditExpense}
                onDelete={handleDeleteExpense}
              />
            ) : (
              <div className="bg-white rounded-2xl p-12 shadow-sm text-center">
                <div className="text-gray-400 mb-4">
                  <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No expenses yet</h3>
                <p className="text-gray-600 mb-6">Start tracking your spending by adding your first expense</p>
                <button
                  onClick={() => setIsFormOpen(true)}
                  className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition-colors"
                >
                  Add First Expense
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Add Button */}
      <button
        onClick={() => setIsFormOpen(true)}
        className="fixed bottom-8 right-8 w-14 h-14 bg-red-500 text-white rounded-full shadow-lg hover:bg-red-600 transition-all hover:scale-110 flex items-center justify-center text-2xl font-light z-40"
      >
        +
      </button>

      {/* Add/Edit Expense Form */}
      <AddExpenseForm
        isOpen={isFormOpen}
        onClose={handleCloseForm}
        onSave={handleSaveExpense}
        editingExpense={editingExpense}
      />
    </div>
  );
};

export default HomePage;