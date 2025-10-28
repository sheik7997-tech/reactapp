import React from 'react';

const BudgetSummary = ({ summaries, loading, onDelete }) => {
  if (loading) {
    return <div>Loading budget summary...</div>;
  }

  if (!summaries || summaries.length === 0) {
    return <div>No categories found</div>;
  }

  return (
    <div>
      <h2>Budget Summary</h2>
      {summaries.map((summary, index) => (
        <div key={index}>
          <h3>{summary.categoryName}</h3>
          <p>Allocated Amount: ${summary.allocatedAmount}</p>
          <p>Description: {summary.description || 'No description'}</p>
          <p>Spent: ${summary.spentAmount}</p>
          <p>Remaining: ${summary.remainingAmount}</p>
          {onDelete && summary.id && (
            <button onClick={() => onDelete(summary.id)}>Delete</button>
          )}
        </div>
      ))}
    </div>
  );
};

export default BudgetSummary;