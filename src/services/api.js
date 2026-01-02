import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api/v1';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('admin_token');
      localStorage.removeItem('admin_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (email, password) => api.post('/admin/login', { email, password }),
  logout: () => {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_user');
  },
};

// Languages API
export const languagesAPI = {
  getAll: () => api.get('/languages'),
  getActive: () => api.get('/languages/active'),
};

// Dua Categories API
export const duaCategoriesAPI = {
  getAll: (params) => api.get('/dua-categories', { params }),
  getById: (id) => api.get(`/dua-categories/${id}`),
  create: (data) => api.post('/dua-categories', data),
  update: (id, data) => api.put(`/dua-categories/${id}`, data),
  delete: (id) => api.delete(`/dua-categories/${id}`),
};

// Duas API
export const duasAPI = {
  getAll: (params) => api.get('/duas', { params }),
  getById: (id) => api.get(`/duas/${id}`),
  create: (data) => api.post('/duas', data),
  update: (id, data) => api.put(`/duas/${id}`, data),
  delete: (id) => api.delete(`/duas/${id}`),
  getFeatured: () => api.get('/duas/featured'),
  getByCategory: (categoryId) => api.get(`/duas/category/${categoryId}`),
};

// Challenges API
export const challengesAPI = {
  getAll: (params) => api.get('/challenges', { params }),
  getById: (id) => api.get(`/challenges/${id}`),
  create: (data) => api.post('/challenges', data),
  update: (id, data) => api.put(`/challenges/${id}`, data),
  delete: (id) => api.delete(`/challenges/${id}`),
  getActive: () => api.get('/challenges/active'),
  getCollaborative: () => api.get('/challenges/collaborative'),
};

// Stats API
export const statsAPI = {
  getDashboard: () => api.get('/admin/stats/dashboard'),
};

export default api;
