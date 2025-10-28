import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

// Add request interceptor to log all API calls
axios.interceptors.request.use(request => {
  console.log('Starting API Request:', request.method, request.url);
  return request;
});

// Add response interceptor to log responses/errors
axios.interceptors.response.use(
  response => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  error => {
    console.error('API Error:', {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message
    });
    throw error;
  }
);

export const getBudgetSummary = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/categories/summary`);
    return response.data;
  } catch (error) {
    console.error('Failed to get budget summary:', error);
    throw error;
  }
};

export const addCategory = async (category) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/categories`, category);
    return response.data;
  } catch (error) {
    console.error('Failed to add category:', error);
    throw error;
  }
};

export const getCategories = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/categories`);
    return response.data;
  } catch (error) {
    console.error('Failed to get categories:', error);
    throw error;
  }
};

export const deleteCategory = async (id) => {
  try {
    await axios.delete(`${API_BASE_URL}/categories/${id}`);
  } catch (error) {
    console.error('Failed to delete category:', error);
    throw error;
  }
};