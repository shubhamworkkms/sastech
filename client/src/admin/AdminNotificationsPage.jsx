import React, { useCallback, useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import { Bell, CheckCheck, Loader2 } from 'lucide-react';
import adminApi from '../services/adminApi';
import { getApiErrorMessage } from '../services/api';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

export default function AdminNotificationsPage() {
  const { showToast } = useToast();
  const outletCtx = useOutletContext();
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/admin/notifications');
      setNotifications(res.data.notifications || []);
      outletCtx?.refreshUnreadCount?.();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast, outletCtx]);

  useEffect(() => {
    load();
  }, [load]);

  async function markRead(id) {
    try {
      await adminApi.put(`/admin/notifications/${id}/read`);
      load();
    } catch {}
  }

  async function markAllRead() {
    try {
      await adminApi.put('/admin/notifications/read-all');
      showToast('All notifications marked as read.', 'success');
      load();
    } catch {}
  }

  return (
    <div className="space-y-6">
      <SeoHead title="Notifications | SAS Techs Admin" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#203B60]">Admin Notifications</h1>
          <p className="text-sm text-slate-500">Real-time alerts for new client leads and user sign-ins.</p>
        </div>
        <button type="button" onClick={markAllRead} className="btn-outline px-4 py-2 text-xs">
          <CheckCheck className="h-4 w-4 text-[#08A9D5]" />
          Mark All Read
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#08A9D5]" />
        </div>
      ) : notifications.length === 0 ? (
        <div className="rounded-2xl border border-[#DCEAF7] bg-white p-12 text-center text-sm text-slate-500">
          No notifications yet.
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n._id}
              className={`flex flex-wrap items-center justify-between gap-4 rounded-2xl border p-4 shadow-sm ${
                n.isRead ? 'border-[#DCEAF7] bg-white' : 'border-[#08A9D5]/40 bg-[#EAF4FC]/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#08A9D5] shadow-sm">
                  <Bell className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#203B60]">{n.title}</div>
                  <div className="text-xs text-slate-600">{n.message}</div>
                  <div className="mt-1 text-[11px] text-slate-400">
                    {new Date(n.createdAt).toLocaleString()}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {n.link && (
                  <Link
                    to={n.link}
                    onClick={() => !n.isRead && markRead(n._id)}
                    className="rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-[#08A9D5] shadow-sm hover:bg-[#EAF4FC]"
                  >
                    Open
                  </Link>
                )}
                {!n.isRead && (
                  <button
                    type="button"
                    onClick={() => markRead(n._id)}
                    className="rounded-lg border border-[#DCEAF7] bg-white px-3 py-1.5 text-xs font-semibold text-slate-600"
                  >
                    Mark Read
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

