import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api, { getApiErrorMessage } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [googleAuthConfig, setGoogleAuthConfig] = useState({
    configured: false,
    clientId: import.meta.env.VITE_GOOGLE_CLIENT_ID || null,
  });

  const fetchUserProfile = useCallback(async () => {
    try {
      const res = await api.get('/auth/profile');
      if (res.data?.user) {
        setUser(res.data.user);
        setEnquiries(res.data.enquiries || []);
      }
    } catch {
      setUser(null);
      setEnquiries([]);
      localStorage.removeItem('sas_user_token');
    }
  }, []);

  useEffect(() => {
    async function init() {
      try {
        const statusRes = await api.get('/auth/google/status');
        const serverConfigured = Boolean(statusRes.data?.configured && statusRes.data?.clientId);
        const clientEnvId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';
        const activeClientId = statusRes.data?.clientId || clientEnvId || null;

        setGoogleAuthConfig({
          configured: serverConfigured && Boolean(activeClientId),
          clientId: activeClientId,
        });
      } catch {
        setGoogleAuthConfig({ configured: false, clientId: null });
      }

      if (localStorage.getItem('sas_user_token')) {
        await fetchUserProfile();
      } else {
        // Attempt cookie-based silent check only if needed; skip unnecessary 401 noise on public visitors
        setLoading(false);
        return;
      }
      setLoading(false);
    }
    init();
  }, [fetchUserProfile]);

  const loginWithGoogleCredential = useCallback(async (credential) => {
    try {
      const res = await api.post('/auth/google', { credential });
      if (res.data?.token) {
        localStorage.setItem('sas_user_token', res.data.token);
      }
      setUser(res.data.user);
      await fetchUserProfile();
      return { success: true, user: res.data.user };
    } catch (err) {
      return { success: false, message: getApiErrorMessage(err, 'Google login failed.') };
    }
  }, [fetchUserProfile]);

  const updateUserProfile = useCallback(async (payload) => {
    try {
      const res = await api.put('/auth/profile', payload);
      setUser(res.data.user);
      return { success: true, user: res.data.user };
    } catch (err) {
      return { success: false, message: getApiErrorMessage(err, 'Failed to update profile.') };
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // Ignore network error on logout
    } finally {
      localStorage.removeItem('sas_user_token');
      setUser(null);
      setEnquiries([]);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        enquiries,
        loading,
        googleAuthConfig,
        loginWithGoogleCredential,
        updateUserProfile,
        refreshUserProfile: fetchUserProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

