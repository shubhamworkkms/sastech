import axios from 'axios';

function normalizeApiBaseUrl(rawUrl) {
  if (!rawUrl) return '/api';
  const trimmed = String(rawUrl).trim().replace(/\/+$/, '');
  if (!trimmed) return '/api';
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
}

const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_URL);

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

