import React, { useState } from 'react';

const CategoryForm = ({ onAdd }) => {
  const [formData, setFormData] = useState({
    categoryName: '',
    allocatedAmount: '',
    description: ''
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validate = () => {
    const newErrors = {};
    
    if (!formData.categoryName.trim()) {
      newErrors.categoryName = 'Category name is required';
    }
    
    const amount = parseFloat(formData.allocatedAmount);
    if (isNaN(amount) || amount < 0) {
      newErrors.allocatedAmount = 'Allocated amount must be a non-negative number';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Description is required';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onAdd({
        ...formData,
        allocatedAmount: parseFloat(formData.allocatedAmount)
      });
      setFormData({ categoryName: '', allocatedAmount: '', description: '' });
      setErrors({});
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="categoryName">Category Name:</label>
        <input
          type="text"
          id="categoryName"
          name="categoryName"
          value={formData.categoryName}
          onChange={handleChange}
        />
        {errors.categoryName && <span>{errors.categoryName}</span>}
      </div>
      
      <div>
        <label htmlFor="allocatedAmount">Allocated Amount:</label>
        <input
          type="number"
          id="allocatedAmount"
          name="allocatedAmount"
          value={formData.allocatedAmount}
          onChange={handleChange}
        />
        {errors.allocatedAmount && <span>{errors.allocatedAmount}</span>}
      </div>
      
      <div>
        <label htmlFor="description">Description:</label>
        <input
          type="text"
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
        {errors.description && <span>{errors.description}</span>}
      </div>
      
      <button type="submit">Add Category</button>
    </form>
  );
};

export default CategoryForm;