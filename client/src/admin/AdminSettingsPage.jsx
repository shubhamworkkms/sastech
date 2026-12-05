import React, { useState } from 'react';
import { KeyRound, Loader2, Save, UserCheck } from 'lucide-react';
import adminApi from '../services/adminApi';
import { getApiErrorMessage } from '../services/api';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

export default function AdminSettingsPage() {
  const { admin, refreshAdmin } = useAdminAuth();
  const { showToast } = useToast();

  const [profile, setProfile] = useState({
    name: admin?.name || '',
    notificationEmail: admin?.notificationEmail || '',
  });
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPass, setSavingPass] = useState(false);

  async function handleProfileSave(e) {
    e.preventDefault();
    setSavingProfile(true);
    try {
      await adminApi.put('/admin/auth/profile', profile);
      showToast('Admin profile & notification email updated.', 'success');
      refreshAdmin();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSavingProfile(false);
    }
  }

  async function handlePasswordChange(e) {
    e.preventDefault();
    if (passwords.newPassword !== passwords.confirmPassword) {
      showToast('New password and confirmation do not match.', 'error');
      return;
    }
    if (passwords.newPassword.length < 8) {
      showToast('New password must be at least 8 characters.', 'error');
      return;
    }
    setSavingPass(true);
    try {
      await adminApi.put('/admin/auth/change-password', {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword,
      });
      showToast('Admin password updated successfully.', 'success');
      setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSavingPass(false);
    }
  }

  return (
    <div className="space-y-6">
      <SeoHead title="Admin Settings | SAS Techs" />

      <div>
        <h1 className="text-2xl font-extrabold text-[#203B60]">Account &amp; Notification Settings</h1>
        <p className="text-sm text-slate-500">
          Update your administrator profile, lead alert email, and account security password.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <form onSubmit={handleProfileSave} className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <UserCheck className="h-5 w-5 text-[#08A9D5]" />
            <h2 className="text-base font-bold text-[#203B60]">Admin Profile &amp; Lead Alerts</h2>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Admin Name</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => setProfile({ ...profile, name: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Login Email (Read-only)</label>
            <input type="email" value={admin?.email || ''} disabled className="input-field bg-slate-50 text-slate-500" />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">
              Notification Email (Receives New Lead Alerts)
            </label>
            <input
              type="email"
              placeholder="contact@sastechs.in"
              value={profile.notificationEmail}
              onChange={(e) => setProfile({ ...profile, notificationEmail: e.target.value })}
              className="input-field"
            />
          </div>
          <button type="submit" disabled={savingProfile} className="btn-cyan px-5 py-2.5 text-xs">
            {savingProfile ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            Update Profile
          </button>
        </form>

        <form onSubmit={handlePasswordChange} className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <KeyRound className="h-5 w-5 text-[#203B60]" />
            <h2 className="text-base font-bold text-[#203B60]">Change Password</h2>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Current Password</label>
            <input
              type="password"
              value={passwords.currentPassword}
              onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">New Password (min 8 chars)</label>
            <input
              type="password"
              value={passwords.newPassword}
              onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Confirm New Password</label>
            <input
              type="password"
              value={passwords.confirmPassword}
              onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
              className="input-field"
              required
            />
          </div>
          <button type="submit" disabled={savingPass} className="btn-navy px-5 py-2.5 text-xs">
            {savingPass ? <Loader2 className="h-4 w-4 animate-spin" /> : <KeyRound className="h-4 w-4" />}
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}

