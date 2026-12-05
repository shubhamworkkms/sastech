import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api, { getApiErrorMessage } from '../services/api';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAdminSession = useCallback(async () => {
    try {
      const res = await api.get('/admin/auth/me', {
        headers: { 'X-Use-Admin-Auth': 'true' },
      });
      setAdmin(res.data.admin);
    } catch {
      setAdmin(null);
      localStorage.removeItem('sas_admin_token');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (localStorage.getItem('sas_admin_token')) {
      checkAdminSession();
    } else {
      setLoading(false);
    }
  }, [checkAdminSession]);

  const login = useCallback(async ({ email, password, rememberMe }) => {
    try {
      const res = await api.post('/admin/auth/login', { email, password, rememberMe });
      if (res.data?.token) {
        localStorage.setItem('sas_admin_token', res.data.token);
      }
      setAdmin(res.data.admin);
      return { success: true, admin: res.data.admin };
    } catch (err) {
      return { success: false, message: getApiErrorMessage(err, 'Invalid admin credentials.') };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post('/admin/auth/logout', {}, { headers: { 'X-Use-Admin-Auth': 'true' } });
    } catch {
      // Ignore
    } finally {
      localStorage.removeItem('sas_admin_token');
      setAdmin(null);
    }
  }, []);

  return (
    <AdminAuthContext.Provider
      value={{
        admin,
        loading,
        login,
        logout,
        refreshAdmin: checkAdminSession,
      }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  return useContext(AdminAuthContext);
}

