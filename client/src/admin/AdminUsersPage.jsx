import React, { useCallback, useEffect, useState } from 'react';
import { Ban, CheckCircle2, Eye, Loader2, Search, Trash2, X } from 'lucide-react';
import adminApi from '../services/adminApi';
import { getApiErrorMessage } from '../services/api';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

export default function AdminUsersPage() {
  const { showToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [selectedUserDetail, setSelectedUserDetail] = useState(null);

  const loadUsers = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set('q', q);
      if (statusFilter !== 'All') params.set('status', statusFilter);
      const res = await adminApi.get(`/admin/users?${params.toString()}`);
      setUsers(res.data.users || []);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [q, statusFilter, showToast]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  async function viewUser(id) {
    try {
      const res = await adminApi.get(`/admin/users/${id}`);
      setSelectedUserDetail(res.data);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  async function updateStatus(id, status) {
    try {
      await adminApi.put(`/admin/users/${id}`, { status });
      showToast(`User status updated to ${status}.`, 'success');
      loadUsers();
      if (selectedUserDetail?.user?._id === id) {
        viewUser(id);
      }
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  async function deleteUser(id) {
    if (!window.confirm('Delete this registered user account?')) return;
    try {
      await adminApi.delete(`/admin/users/${id}`);
      showToast('User deleted.', 'success');
      setSelectedUserDetail(null);
      loadUsers();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  return (
    <div className="space-y-6">
      <SeoHead title="User Management | SAS Techs Admin" />

      <div>
        <h1 className="text-2xl font-extrabold text-[#203B60]">User Management</h1>
        <p className="text-sm text-slate-500">
          Manage optional Google-authenticated users, review profiles, and control account status.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 rounded-2xl border border-[#DCEAF7] bg-white p-4 shadow-sm">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search users by name, email, or company..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="input-field pl-9 py-2 text-xs"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="input-field w-auto py-2 text-xs"
        >
          <option value="All">All Statuses</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
          <option value="deactivated">Deactivated</option>
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#DCEAF7] bg-white shadow-sm">
        {loading ? (
          <div className="flex justify-center py-16">
            <Loader2 className="h-7 w-7 animate-spin text-[#08A9D5]" />
          </div>
        ) : users.length === 0 ? (
          <div className="py-16 text-center text-sm text-slate-500">
            No registered Google users found yet.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#DCEAF7] bg-[#F5F8FC] text-[#203B60]">
                <tr>
                  <th className="px-4 py-3 font-bold">User</th>
                  <th className="px-4 py-3 font-bold">Company / Phone</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-4 py-3 font-bold">Last Login</th>
                  <th className="px-4 py-3 text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u._id} className="hover:bg-[#F5F8FC]/60">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        {u.avatar ? (
                          <img src={u.avatar} alt={u.name} className="h-8 w-8 rounded-full object-cover" />
                        ) : (
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#08A9D5] font-bold text-white">
                            {u.name?.[0]?.toUpperCase()}
                          </div>
                        )}
                        <div>
                          <div className="font-bold text-[#203B60]">{u.name}</div>
                          <div className="text-[11px] text-slate-500">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      <div>{u.company || '—'}</div>
                      <div className="text-[11px] text-slate-400">{u.phone || '—'}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${
                          u.status === 'active'
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-rose-50 text-rose-700'
                        }`}
                      >
                        {u.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {u.lastLoginAt ? new Date(u.lastLoginAt).toLocaleDateString() : '—'}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => viewUser(u._id)}
                          className="rounded-lg border border-[#DCEAF7] p-1.5 text-[#08A9D5] hover:bg-[#EAF4FC]"
                          title="View Profile"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        {u.status === 'active' ? (
                          <button
                            type="button"
                            onClick={() => updateStatus(u._id, 'blocked')}
                            className="rounded-lg border border-amber-200 p-1.5 text-amber-600 hover:bg-amber-50"
                            title="Block User"
                          >
                            <Ban className="h-4 w-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => updateStatus(u._id, 'active')}
                            className="rounded-lg border border-emerald-200 p-1.5 text-emerald-600 hover:bg-emerald-50"
                            title="Activate User"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => deleteUser(u._id)}
                          className="rounded-lg border border-red-100 p-1.5 text-red-500 hover:bg-red-50"
                          title="Delete User"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedUserDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#203B60]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-xl font-extrabold text-[#203B60]">
                  {selectedUserDetail.user.name}
                </h2>
                <p className="text-xs text-slate-500">{selectedUserDetail.user.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedUserDetail(null)}
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3 rounded-2xl bg-[#F5F8FC] p-4">
                <div>
                  <span className="text-slate-400">Status</span>
                  <div className="font-bold capitalize text-[#203B60]">
                    {selectedUserDetail.user.status}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">Company</span>
                  <div className="font-bold text-[#203B60]">
                    {selectedUserDetail.user.company || 'N/A'}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">Phone</span>
                  <div className="font-bold text-[#203B60]">
                    {selectedUserDetail.user.phone || 'N/A'}
                  </div>
                </div>
                <div>
                  <span className="text-slate-400">Joined</span>
                  <div className="font-bold text-[#203B60]">
                    {new Date(selectedUserDetail.user.createdAt).toLocaleDateString()}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-[#203B60]">
                  Linked Enquiries ({selectedUserDetail.leads?.length || 0})
                </h3>
                {selectedUserDetail.leads?.length > 0 ? (
                  <div className="mt-2 space-y-2">
                    {selectedUserDetail.leads.map((l) => (
                      <div key={l._id} className="flex justify-between rounded-xl border border-[#DCEAF7] p-3">
                        <div>
                          <div className="font-mono font-bold text-[#08A9D5]">{l.leadId}</div>
                          <div className="font-semibold text-[#203B60]">{l.serviceRequired}</div>
                        </div>
                        <span className="self-center rounded-full bg-[#EAF4FC] px-2.5 py-0.5 font-bold">
                          {l.status}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="mt-2 text-slate-500">No enquiries linked to this user.</p>
                )}
              </div>

              <div className="flex flex-wrap justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => updateStatus(selectedUserDetail.user._id, 'active')}
                  className="rounded-xl bg-emerald-50 px-3 py-2 font-bold text-emerald-700"
                >
                  Activate
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(selectedUserDetail.user._id, 'deactivated')}
                  className="rounded-xl bg-amber-50 px-3 py-2 font-bold text-amber-700"
                >
                  Deactivate
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(selectedUserDetail.user._id, 'blocked')}
                  className="rounded-xl bg-rose-50 px-3 py-2 font-bold text-rose-700"
                >
                  Block
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

