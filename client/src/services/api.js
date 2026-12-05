import axios from 'axios';

function normalizeApiBaseUrl(rawUrl) {
  if (!rawUrl) return '/api';
  const trimmed = String(rawUrl).trim().replace(/\/+$/, '');
  if (!trimmed) return '/api';
  return trimmed.endsWith('/api') ? trimmed : `${trimmed}/api`;
}

const API_BASE_URL = normalizeApiBaseUrl(import.meta.env.VITE_API_URL);

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

api.interceptors.request.use((config) => {
  const isAdminEndpoint =
    config.url?.startsWith('/admin') ||
    config.url?.includes('/admin/') ||
    config.headers?.['X-Use-Admin-Auth'] === 'true';

  if (isAdminEndpoint) {
    const adminToken = localStorage.getItem('sas_admin_token');
    if (adminToken && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${adminToken}`;
    }
  } else {
    const userToken = localStorage.getItem('sas_user_token');
    if (userToken && !config.headers.Authorization) {
      config.headers.Authorization = `Bearer ${userToken}`;
    }
  }
  return config;
});

export function getApiErrorMessage(err, fallback = 'Something went wrong. Please try again.') {
  return err?.response?.data?.message || err?.message || fallback;
}

export function resolveMediaUrl(url) {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  if (url.startsWith('/uploads')) {
    const origin = API_BASE_URL.startsWith('http') ? new URL(API_BASE_URL).origin : '';
    return `${origin}${url}`;
  }
  return url;
}

export default api;

