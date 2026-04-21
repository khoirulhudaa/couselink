import axios from 'axios';

const api = axios.create({
  baseURL: 'https://be-school.kiraproject.id',
});

// Tambahkan token ke header setiap request jika ada
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;