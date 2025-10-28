import React, { useState, useEffect } from 'react';
import CategoryForm from './CategoryForm';
import BudgetSummary from './BudgetSummary';
import * as api from '../services/api';

const Home = ({ user, onLogout }) => {
  const [summaries, setSummaries] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBudgetSummary = async () => {
    try {
      setLoading(true);
      const data = await api.getBudgetSummary();
      setSummaries(data);
    } catch (error) {
      console.error('Error fetching budget summary:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBudgetSummary();
  }, []);

  const handleAddCategory = async (category) => {
    try {
      await api.addCategory(category);
      fetchBudgetSummary();
    } catch (error) {
      console.error('Error adding category:', error);
    }
  };

  const handleDeleteCategory = async (id) => {
    try {
      await api.deleteCategory(id);
      fetchBudgetSummary();
    } catch (error) {
      console.error('Error deleting category:', error);
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Personal Budget Tracker</h1>
        <div>
          <span style={{ marginRight: '15px' }}>Welcome, {user.username}!</span>
          <button onClick={onLogout} style={{ padding: '8px 16px', backgroundColor: '#dc3545', color: 'white', border: 'none' }}>
            Logout
          </button>
        </div>
      </div>
      
      <CategoryForm onAdd={handleAddCategory} />
      <BudgetSummary summaries={summaries} loading={loading} onDelete={handleDeleteCategory} />
    </div>
  );
};

export default Home;