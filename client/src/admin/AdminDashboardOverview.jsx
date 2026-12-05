import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Inbox,
  Sparkles,
  Clock,
  PhoneCall,
  CheckCircle2,
  FolderKanban,
  Wrench,
  Users,
  Loader2,
  ArrowRight,
  Activity,
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from 'recharts';
import adminApi from '../services/adminApi';
import SeoHead from '../components/SeoHead';

export default function AdminDashboardOverview() {
  const [overview, setOverview] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [dashRes, anaRes] = await Promise.all([
          adminApi.get('/admin/dashboard'),
          adminApi.get('/admin/analytics'),
        ]);
        setOverview(dashRes.data);
        setAnalytics(anaRes.data);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#08A9D5]" />
      </div>
    );
  }

  const stats = overview?.stats || {};
  const kpiCards = [
    { label: 'Total Leads', value: stats.totalLeads ?? 0, icon: Inbox, color: 'text-[#08A9D5]', bg: 'bg-[#EAF4FC]' },
    { label: 'New Enquiries', value: stats.newEnquiries ?? 0, icon: Sparkles, color: 'text-[#FFB800]', bg: 'bg-amber-50' },
    { label: 'Pending Leads', value: stats.pendingLeads ?? 0, icon: Clock, color: 'text-indigo-600', bg: 'bg-indigo-50' },
    { label: 'Contacted Leads', value: stats.contactedLeads ?? 0, icon: PhoneCall, color: 'text-sky-600', bg: 'bg-sky-50' },
    { label: 'Converted Leads', value: stats.convertedLeads ?? 0, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Total Projects', value: stats.totalProjects ?? 0, icon: FolderKanban, color: 'text-[#203B60]', bg: 'bg-slate-100' },
    { label: 'Total Services', value: stats.totalServices ?? 0, icon: Wrench, color: 'text-[#08A9D5]', bg: 'bg-[#EAF4FC]' },
    { label: 'Registered Users', value: stats.registeredUsers ?? 0, icon: Users, color: 'text-violet-600', bg: 'bg-violet-50' },
  ];

  const totalLeadsForPct = Math.max(stats.totalLeads || 0, 1);

  return (
    <div className="space-y-6">
      <SeoHead title="Dashboard Overview | SAS Techs Admin" />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-[#203B60]">Dashboard Overview</h1>
          <p className="text-sm text-slate-500">Live statistics and analytics from MongoDB.</p>
        </div>
        <Link to="/admin/leads" className="btn-cyan px-4 py-2 text-xs">
          Manage All Leads
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card) => (
          <div
            key={card.label}
            className="flex items-center justify-between rounded-2xl border border-[#DCEAF7] bg-white p-5 shadow-sm"
          >
            <div>
              <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {card.label}
              </div>
              <div className="mt-1.5 font-display text-3xl font-extrabold text-[#203B60]">
                {card.value}
              </div>
            </div>
            <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.bg} ${card.color}`}>
              <card.icon className="h-6 w-6" />
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#203B60]">Monthly Lead &amp; Conversion Chart</h2>
          <p className="text-xs text-slate-500">Last 6 months from MongoDB enquiries</p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics?.monthlyLeads || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip />
                <Bar dataKey="total" name="Total Leads" fill="#08A9D5" radius={[6, 6, 0, 0]} />
                <Bar dataKey="converted" name="Converted" fill="#203B60" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm">
          <h2 className="text-base font-bold text-[#203B60]">Weekly Enquiry Trend</h2>
          <p className="text-xs text-slate-500">Enquiries received over the last 7 days</p>
          <div className="mt-4 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analytics?.weeklyEnquiries || []}>
                <defs>
                  <linearGradient id="weeklyFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#08A9D5" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#08A9D5" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#475569' }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12, fill: '#475569' }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="enquiries"
                  name="Enquiries"
                  stroke="#08A9D5"
                  strokeWidth={2.5}
                  fill="url(#weeklyFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Lead Conversion Overview & Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm lg:col-span-5">
          <h2 className="text-base font-bold text-[#203B60]">Lead Conversion Overview</h2>
          <div className="mt-4 space-y-3.5">
            {(overview?.leadConversionOverview || []).map((item) => {
              const pct = Math.round((item.count / totalLeadsForPct) * 100);
              return (
                <div key={item.status}>
                  <div className="flex justify-between text-xs font-semibold">
                    <span className="text-[#203B60]">{item.status}</span>
                    <span className="text-slate-500">
                      {item.count} ({stats.totalLeads ? `${pct}%` : '0%'})
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#EAF4FC]">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#08A9D5] to-[#203B60]"
                      style={{ width: `${stats.totalLeads ? pct : 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm lg:col-span-7">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#203B60]">Recent Enquiries</h2>
            <Link to="/admin/leads" className="text-xs font-bold text-[#08A9D5] hover:underline">
              View All
            </Link>
          </div>
          {overview?.recentEnquiries?.length ? (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-100 text-slate-400">
                    <th className="pb-2.5 font-semibold">Lead ID</th>
                    <th className="pb-2.5 font-semibold">Client</th>
                    <th className="pb-2.5 font-semibold">Service</th>
                    <th className="pb-2.5 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {overview.recentEnquiries.map((lead) => (
                    <tr key={lead._id} className="hover:bg-[#F5F8FC]">
                      <td className="py-3 font-mono font-bold text-[#08A9D5]">{lead.leadId}</td>
                      <td className="py-3">
                        <div className="font-semibold text-[#203B60]">{lead.fullName}</div>
                        <div className="text-[11px] text-slate-400">{lead.email}</div>
                      </td>
                      <td className="py-3 text-slate-600">{lead.serviceRequired}</td>
                      <td className="py-3">
                        <span className="rounded-full bg-[#EAF4FC] px-2.5 py-1 text-[11px] font-bold text-[#203B60]">
                          {lead.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="mt-6 text-center text-sm text-slate-500">
              No enquiries recorded yet. Enquiries submitted on the website will appear here immediately.
            </p>
          )}
        </div>
      </div>

      {/* Recent Activity Feed */}
      <div className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-[#08A9D5]" />
          <h2 className="text-base font-bold text-[#203B60]">Recent Activity</h2>
        </div>
        {overview?.recentActivity?.length ? (
          <div className="mt-4 divide-y divide-slate-100">
            {overview.recentActivity.map((act) => (
              <div key={act._id} className="flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs">
                <div>
                  <span className="font-bold text-[#203B60]">{act.actorName}</span>{' '}
                  <span className="rounded bg-[#F5F8FC] px-2 py-0.5 font-mono text-[11px] text-[#08A9D5]">
                    {act.action}
                  </span>{' '}
                  <span className="text-slate-600">{act.details}</span>
                </div>
                <span className="text-slate-400">{new Date(act.createdAt).toLocaleString()}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-4 text-xs text-slate-500">No activity recorded yet.</p>
        )}
      </div>
    </div>
  );
}

