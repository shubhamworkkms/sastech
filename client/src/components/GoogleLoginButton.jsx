import React, { useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

export default function GoogleLoginButton({ onSuccess, compact = false }) {
  const { googleAuthConfig, loginWithGoogleCredential } = useAuth();
  const { showToast } = useToast();
  const buttonContainerRef = useRef(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);

  useEffect(() => {
    if (!googleAuthConfig.configured || !googleAuthConfig.clientId) {
      return;
    }

    const existing = document.getElementById('google-gsi-client');
    if (existing) {
      if (window.google?.accounts?.id) setScriptLoaded(true);
      return;
    }

    const script = document.createElement('script');
    script.id = 'google-gsi-client';
    script.src = 'https://accounts.google.com/gsi/client';
    script.async = true;
    script.defer = true;
    script.onload = () => setScriptLoaded(true);
    document.body.appendChild(script);
  }, [googleAuthConfig.configured, googleAuthConfig.clientId]);

  useEffect(() => {
    if (!scriptLoaded || !googleAuthConfig.configured || !googleAuthConfig.clientId) return;
    if (!window.google?.accounts?.id || !buttonContainerRef.current) return;

    window.google.accounts.id.initialize({
      client_id: googleAuthConfig.clientId,
      callback: async (response) => {
        if (!response?.credential) return;
        const result = await loginWithGoogleCredential(response.credential);
        if (result.success) {
          showToast(`Welcome, ${result.user.name}!`, 'success');
          if (onSuccess) onSuccess(result.user);
        } else {
          showToast(result.message || 'Google sign-in failed.', 'error');
        }
      },
    });

    buttonContainerRef.current.innerHTML = '';
    window.google.accounts.id.renderButton(buttonContainerRef.current, {
      theme: 'outline',
      size: compact ? 'medium' : 'large',
      text: 'continue_with',
      shape: 'pill',
    });
  }, [scriptLoaded, googleAuthConfig, loginWithGoogleCredential, showToast, onSuccess, compact]);

  // Requirement: Activate Google login ONLY when Google OAuth credentials are configured
  if (!googleAuthConfig.configured || !googleAuthConfig.clientId) {
    return null;
  }

  return <div ref={buttonContainerRef} className="inline-flex items-center" />;
}

