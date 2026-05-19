import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      'An unexpected error occurred.';
    return Promise.reject(new Error(message));
  }
);

export const fetchUserProfile = (username) => api.get(`/user/${username}`);

export const fetchUserRepos = (username) => api.get(`/repos/${username}`);

export const generatePortfolio = (payload) => api.post('/portfolio', payload);

export const getPortfolio = (username) => api.get(`/portfolio/${username}`);

export default api;
