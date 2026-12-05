import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

const adminApi = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('sas_admin_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  config.headers['X-Use-Admin-Auth'] = 'true';
  return config;
});

export default adminApi;

