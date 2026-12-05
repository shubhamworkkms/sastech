import React, { useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Loader2, LogOut, Save, User as UserIcon, FileText } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

export default function ProfilePage() {
  const { user, enquiries, loading, updateUserProfile, logout } = useAuth();
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
    company: user?.company || '',
  });
  const [saving, setSaving] = useState(false);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#08A9D5]" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    const res = await updateUserProfile(form);
    setSaving(false);
    if (res.success) {
      showToast('Profile updated successfully.', 'success');
    } else {
      showToast(res.message || 'Could not update profile.', 'error');
    }
  }

  return (
    <div className="bg-[#F5F8FC] py-14">
      <SeoHead title="My Profile | SAS Techs" />
      <div className="section-container max-w-5xl space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#DCEAF7] bg-white p-6 shadow-card">
          <div className="flex items-center gap-4">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="h-16 w-16 rounded-2xl object-cover" />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#08A9D5] text-2xl font-bold text-white">
                {user.name?.[0]?.toUpperCase()}
              </div>
            )}
            <div>
              <h1 className="text-2xl font-extrabold text-[#203B60]">{user.name}</h1>
              <p className="text-sm text-slate-500">{user.email}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-100"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-[#DCEAF7] bg-white p-6 shadow-card lg:col-span-5">
            <div className="flex items-center gap-2">
              <UserIcon className="h-5 w-5 text-[#08A9D5]" />
              <h2 className="text-lg font-bold text-[#203B60]">Account Details</h2>
            </div>
            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Phone</label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Company</label>
                <input
                  type="text"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="input-field"
                />
              </div>
              <button type="submit" disabled={saving} className="btn-cyan w-full">
                {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                Save Changes
              </button>
            </form>
          </div>

          <div className="rounded-3xl border border-[#DCEAF7] bg-white p-6 shadow-card lg:col-span-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-[#08A9D5]" />
                <h2 className="text-lg font-bold text-[#203B60]">Your Submitted Enquiries</h2>
              </div>
              <Link to="/contact" className="text-xs font-bold text-[#08A9D5] hover:underline">
                + New Enquiry
              </Link>
            </div>

            {enquiries.length === 0 ? (
              <div className="mt-8 rounded-2xl bg-[#F5F8FC] p-8 text-center">
                <p className="text-sm text-slate-600">No enquiries linked to your email yet.</p>
                <Link to="/contact" className="btn-outline mt-4">
                  Start a Project Enquiry
                </Link>
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {enquiries.map((lead) => (
                  <div
                    key={lead._id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#DCEAF7] bg-[#F5F8FC]/60 p-4"
                  >
                    <div>
                      <span className="font-mono text-xs font-bold text-[#08A9D5]">{lead.leadId}</span>
                      <div className="text-sm font-bold text-[#203B60]">{lead.serviceRequired}</div>
                      <div className="text-xs text-slate-500">
                        Submitted {new Date(lead.createdAt).toLocaleDateString()} • {lead.projectBudget}
                      </div>
                    </div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-[#203B60] shadow-sm">
                      {lead.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

