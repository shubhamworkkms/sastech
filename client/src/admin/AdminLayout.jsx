import React, { useEffect, useState } from 'react';
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Inbox,
  FolderKanban,
  Wrench,
  MessageSquareQuote,
  HelpCircle,
  FileEdit,
  Bell,
  Settings,
  LogOut,
  Search,
  Menu,
  X,
  ExternalLink,
  Loader2,
} from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import adminApi from '../services/adminApi';

const MENU_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/leads', label: 'Leads', icon: Inbox },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/services', label: 'Services', icon: Wrench },
  { to: '/admin/users', label: 'Users', icon: Users },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/faqs', label: 'FAQs', icon: HelpCircle },
  { to: '/admin/content', label: 'Website Content', icon: FileEdit },
  { to: '/admin/notifications', label: 'Notifications', icon: Bell },
  { to: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { admin, loading, logout } = useAdminAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);

  useEffect(() => {
    if (!admin) return;
    async function loadNotifs() {
      try {
        const res = await adminApi.get('/admin/notifications');
        setUnreadCount(res.data.unreadCount || 0);
      } catch {
        // Ignore
      }
    }
    loadNotifs();
  }, [admin]);

  useEffect(() => {
    const q = searchQuery.trim();
    if (!q || !admin) {
      setSearchResults(null);
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await adminApi.get(`/admin/search?q=${encodeURIComponent(q)}`);
        setSearchResults(res.data);
      } catch {
        setSearchResults(null);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery, admin]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F5F8FC]">
        <Loader2 className="h-8 w-8 animate-spin text-[#08A9D5]" />
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  async function handleLogout() {
    await logout();
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="flex min-h-screen bg-[#F5F8FC] text-[#203B60]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-[#203B60]/40 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#DCEAF7] bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#DCEAF7] px-5">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#203B60] to-[#08A9D5] text-white">
              <span className="font-display text-base font-extrabold">S</span>
            </div>
            <div>
              <span className="block font-display text-base font-extrabold leading-none text-[#203B60]">
                SAS <span className="text-[#08A9D5]">Admin</span>
              </span>
              <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                Control Center
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-500 lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {MENU_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-[#08A9D5] to-[#0693BA] text-white shadow-sm'
                    : 'text-[#203B60]/80 hover:bg-[#EAF4FC] hover:text-[#08A9D5]'
                }`
              }
            >
              <span className="flex items-center gap-3">
                <item.icon className="h-4 w-4" />
                {item.label}
              </span>
              {item.to === '/admin/notifications' && unreadCount > 0 && (
                <span className="rounded-full bg-[#FFB800] px-2 py-0.5 text-[11px] font-bold text-[#203B60]">
                  {unreadCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-[#DCEAF7] p-3">
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-[#DCEAF7] bg-white/90 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#DCEAF7] p-2 text-[#203B60] lg:hidden"
              aria-label="Open admin menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            {/* Global Admin Search */}
            <div className="relative w-56 sm:w-80">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search leads, projects, services, users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-[#DCEAF7] bg-[#F5F8FC] py-2 pl-9 pr-3 text-xs text-[#203B60] focus:border-[#08A9D5] focus:bg-white focus:outline-none"
              />
              {searchResults && (
                <div className="absolute left-0 right-0 top-11 z-50 max-h-80 overflow-y-auto rounded-2xl border border-[#DCEAF7] bg-white p-3 shadow-glass">
                  {['leads', 'projects', 'services', 'users'].every(
                    (k) => !searchResults[k]?.length
                  ) ? (
                    <p className="py-2 text-center text-xs text-slate-500">No matches found.</p>
                  ) : (
                    <div className="space-y-3 text-xs">
                      {searchResults.leads?.length > 0 && (
                        <div>
                          <div className="font-bold uppercase text-slate-400">Leads</div>
                          {searchResults.leads.map((l) => (
                            <button
                              key={l._id}
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                navigate(`/admin/leads?highlight=${l._id}`);
                              }}
                              className="mt-1 flex w-full justify-between rounded-lg px-2 py-1.5 text-left hover:bg-[#EAF4FC]"
                            >
                              <span className="font-semibold text-[#203B60]">
                                {l.leadId} — {l.fullName}
                              </span>
                              <span className="text-[#08A9D5]">{l.status}</span>
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.projects?.length > 0 && (
                        <div>
                          <div className="font-bold uppercase text-slate-400">Projects</div>
                          {searchResults.projects.map((p) => (
                            <button
                              key={p._id}
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                navigate('/admin/projects');
                              }}
                              className="mt-1 block w-full rounded-lg px-2 py-1.5 text-left font-semibold hover:bg-[#EAF4FC]"
                            >
                              {p.title}
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.services?.length > 0 && (
                        <div>
                          <div className="font-bold uppercase text-slate-400">Services</div>
                          {searchResults.services.map((s) => (
                            <button
                              key={s._id}
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                navigate('/admin/services');
                              }}
                              className="mt-1 block w-full rounded-lg px-2 py-1.5 text-left font-semibold hover:bg-[#EAF4FC]"
                            >
                              {s.title}
                            </button>
                          ))}
                        </div>
                      )}
                      {searchResults.users?.length > 0 && (
                        <div>
                          <div className="font-bold uppercase text-slate-400">Users</div>
                          {searchResults.users.map((u) => (
                            <button
                              key={u._id}
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                navigate('/admin/users');
                              }}
                              className="mt-1 block w-full rounded-lg px-2 py-1.5 text-left font-semibold hover:bg-[#EAF4FC]"
                            >
                              {u.name} ({u.email})
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              target="_blank"
              className="hidden items-center gap-1 rounded-xl border border-[#DCEAF7] px-3 py-1.5 text-xs font-semibold text-[#203B60] hover:bg-[#EAF4FC] sm:inline-flex"
            >
              View Website
              <ExternalLink className="h-3.5 w-3.5 text-[#08A9D5]" />
            </Link>

            <Link
              to="/admin/notifications"
              className="relative rounded-xl border border-[#DCEAF7] p-2 text-[#203B60] hover:bg-[#EAF4FC]"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#FFB800] text-[10px] font-bold text-[#203B60]">
                  {unreadCount}
                </span>
              )}
            </Link>

            <Link
              to="/admin/settings"
              className="flex items-center gap-2 rounded-xl bg-[#EAF4FC] px-3 py-1.5"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#203B60] text-xs font-bold text-white">
                {admin.name?.[0]?.toUpperCase() || 'A'}
              </div>
              <div className="hidden text-left sm:block">
                <div className="text-xs font-bold text-[#203B60]">{admin.name}</div>
                <div className="text-[10px] uppercase text-[#08A9D5]">{admin.role}</div>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet context={{ refreshUnreadCount: async () => {
            try {
              const res = await adminApi.get('/admin/notifications');
              setUnreadCount(res.data.unreadCount || 0);
            } catch {}
          }}} />
        </main>
      </div>
    </div>
  );
}

