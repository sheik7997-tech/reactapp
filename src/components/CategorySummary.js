import React from 'react';

const CategorySummary = ({ budgets, expenses, onDeleteBudget }) => {
  const getCategorySpent = (category) => {
    return expenses
      .filter(expense => expense.category === category)
      .reduce((total, expense) => total + Math.abs(expense.amount), 0);
  };

  const getCategoryColor = (category) => {
    const colors = {
      Transportation: 'border-blue-200 bg-blue-50',
      Entertainment: 'border-red-200 bg-red-50',
      Food: 'border-green-200 bg-green-50',
      Personal: 'border-yellow-200 bg-yellow-50'
    };
    return colors[category] || 'border-gray-200 bg-gray-50';
  };

  const getProgressColor = (remaining, allocated) => {
    const percentage = (remaining / allocated) * 100;
    if (percentage > 50) return 'bg-green-500';
    if (percentage > 25) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Budget Summary</h2>
      <div className="space-y-4">
        {budgets.map((budget) => {
          const spent = getCategorySpent(budget.category);
          const remaining = Math.max(0, budget.allocated - spent);
          const progressPercentage = Math.min(100, (spent / budget.allocated) * 100);

          return (
            <div
              key={budget.id}
              className={`p-4 rounded-xl border-2 ${getCategoryColor(budget.category)} transition-all hover:shadow-md`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-800">{budget.category}</h3>
                  <p className="text-sm text-gray-600">{budget.description}</p>
                </div>
                <button
                  onClick={() => onDeleteBudget(budget.id)}
                  className="text-red-500 hover:text-red-700 text-sm font-medium"
                >
                  Delete
                </button>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Allocated</span>
                  <span className="font-medium">${budget.allocated.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Spent</span>
                  <span className="font-medium text-red-600">${spent.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Remaining</span>
                  <span className={`font-medium ${remaining > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${remaining.toFixed(2)}
                  </span>
                </div>

                <div className="mt-3">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full transition-all duration-300 ${getProgressColor(remaining, budget.allocated)}`}
                      style={{ width: `${progressPercentage}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    {progressPercentage.toFixed(1)}% of budget used
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySummary;