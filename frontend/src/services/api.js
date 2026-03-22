import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API calls
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getProfile: () => apiClient.get('/auth/profile'),
};

// Show API calls
export const showAPI = {
  getAllShows: (params) => apiClient.get('/shows', { params }),
  getShowById: (id) => apiClient.get(`/shows/${id}`),
  createShow: (data) => apiClient.post('/shows', data),
  updateShow: (id, data) => apiClient.put(`/shows/${id}`, data),
  deleteShow: (id) => apiClient.delete(`/shows/${id}`),
};

// Watchlist API calls
export const watchlistAPI = {
  addToWatchlist: (showId) => apiClient.post('/watchlist/add', { showId }),
  removeFromWatchlist: (showId) => apiClient.post('/watchlist/remove', { showId }),
  getWatchlist: () => apiClient.get('/watchlist'),
};

// Review API calls
export const reviewAPI = {
  addReview: (data) => apiClient.post('/reviews/add', data),
  getReviews: (showId) => apiClient.get(`/reviews/${showId}`),
  deleteReview: (id) => apiClient.delete(`/reviews/${id}`),
};

// Watch History API calls
export const historyAPI = {
  addToHistory: (showId) => apiClient.post('/history/add', { showId }),
  getHistory: () => apiClient.get('/history'),
  clearHistory: () => apiClient.delete('/history/clear'),
};

// Admin API calls
export const adminAPI = {
  getDashboardStats: () => apiClient.get('/admin/stats'),
  getAllUsers: (params) => apiClient.get('/admin/users', { params }),
  getAllShows: (params) => apiClient.get('/admin/shows', { params }),
  deleteUser: (id) => apiClient.delete(`/admin/users/${id}`),
  toggleAdminStatus: (id) => apiClient.patch(`/admin/users/${id}/admin`),
};

export default apiClient;
