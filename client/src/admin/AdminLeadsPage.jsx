import React, { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Download,
  Eye,
  Loader2,
  Plus,
  Search,
  Trash2,
  X,
  Calendar,
  Save,
} from 'lucide-react';
import adminApi from '../services/adminApi';
import { getApiErrorMessage } from '../services/api';
import { useSite } from '../context/SiteContext';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

const LEAD_STATUSES = ['New', 'Contacted', 'In Discussion', 'Follow-up', 'Converted', 'Rejected'];

const STATUS_BADGE = {
  New: 'bg-sky-50 text-sky-700 border-sky-200',
  Contacted: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'In Discussion': 'bg-amber-50 text-amber-700 border-amber-200',
  'Follow-up': 'bg-purple-50 text-purple-700 border-purple-200',
  Converted: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Rejected: 'bg-rose-50 text-rose-700 border-rose-200',
};

export default function AdminLeadsPage() {
  const { services } = useSite();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();

  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    q: '',
    status: 'All',
    service: 'All',
    startDate: '',
    endDate: '',
  });
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ total: 0, pages: 1 });

  const [selectedLead, setSelectedLead] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [newNote, setNewNote] = useState('');
  const [saving, setSaving] = useState(false);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: '15',
      });
      if (filters.q) params.set('q', filters.q);
      if (filters.status !== 'All') params.set('status', filters.status);
      if (filters.service !== 'All') params.set('service', filters.service);
      if (filters.startDate) params.set('startDate', filters.startDate);
      if (filters.endDate) params.set('endDate', filters.endDate);

      const res = await adminApi.get(`/leads?${params.toString()}`);
      setLeads(res.data.leads || []);
      setPagination(res.data.pagination || { total: 0, pages: 1 });
    } catch (err) {
      showToast(getApiErrorMessage(err, 'Failed to fetch leads.'), 'error');
    } finally {
      setLoading(false);
    }
  }, [filters, page, showToast]);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  useEffect(() => {
    const highlightId = searchParams.get('highlight');
    if (highlightId) {
      adminApi
        .get(`/leads/${highlightId}`)
        .then((res) => {
          if (res.data?.lead) openLeadDetail(res.data.lead);
        })
        .catch(() => {});
    }
  }, [searchParams]);

  function openLeadDetail(lead) {
    setSelectedLead(lead);
    setEditForm({
      fullName: lead.fullName || '',
      email: lead.email || '',
      mobile: lead.mobile || '',
      companyName: lead.companyName || '',
      serviceRequired: lead.serviceRequired || '',
      projectBudget: lead.projectBudget || '',
      projectDescription: lead.projectDescription || '',
      status: lead.status || 'New',
      followUpDate: lead.followUpDate ? new Date(lead.followUpDate).toISOString().split('T')[0] : '',
    });
    setNewNote('');
  }

  async function handleSaveLead(e) {
    e.preventDefault();
    if (!selectedLead) return;
    setSaving(true);
    try {
      const res = await adminApi.put(`/leads/${selectedLead._id}`, {
        ...editForm,
        newNote: newNote.trim() || undefined,
      });
      showToast('Lead updated successfully.', 'success');
      setSelectedLead(res.data.lead);
      setNewNote('');
      fetchLeads();
    } catch (err) {
      showToast(getApiErrorMessage(err, 'Failed to update lead.'), 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleQuickStatus(leadId, status) {
    try {
      await adminApi.put(`/leads/${leadId}`, { status });
      showToast(`Status updated to ${status}.`, 'success');
      fetchLeads();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  async function handleDeleteLead(id) {
    if (!window.confirm('Are you sure you want to delete this lead permanently?')) return;
    try {
      await adminApi.delete(`/leads/${id}`);
      showToast('Lead deleted.', 'success');
      if (selectedLead?._id === id) setSelectedLead(null);
      fetchLeads();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  async function handleExportCsv() {
    try {
      const params = new URLSearchParams();
      if (filters.q) params.set('q', filters.q);
      if (filters.status !== 'All') params.set('status', filters.status);
      if (filters.service !== 'All') params.set('service', filters.service);
      if (filters.startDate) params.set('startDate', filters.startDate);
      if (filters.endDate) params.set('endDate', filters.endDate);

      const res = await adminApi.get(`/leads/export/csv?${params.toString()}`, {
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `sas-techs-leads-${new Date().toISOString().slice(0, 10)}.csv`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      showToast('Leads exported to CSV.', 'success');
    } catch (err) {
      showToast(getApiErrorMessage(err, 'CSV export failed.'), 'error');
    }
  }

  return (
    <div className="space-y-6">
      <SeoHead title="Lead Management | SAS Techs Admin" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#203B60]">Lead Management</h1>
          <p className="text-sm text-slate-500">
            Track, filter, update statuses, add internal notes, and export enquiries ({pagination.total} total).
          </p>
        </div>
        <button type="button" onClick={handleExportCsv} className="btn-navy px-4 py-2.5 text-xs">
          <Download className="h-4 w-4" />
          Export CSV
        </button>
      </div>

      {/* Filter Bar */}
      <div className="grid gap-3 rounded-2xl border border-[#DCEAF7] bg-white p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search ID, name, email, mobile..."
            value={filters.q}
            onChange={(e) => {
              setPage(1);
              setFilters({ ...filters, q: e.target.value });
            }}
            className="input-field pl-9 py-2 text-xs"
          />
        </div>

        <select
          value={filters.status}
          onChange={(e) => {
            setPage(1);
            setFilters({ ...filters, status: e.target.value });
          }}
          className="input-field py-2 text-xs"
        >
          <option value="All">All Statuses</option>
          {LEAD_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={filters.service}
          onChange={(e) => {
            setPage(1);
            setFilters({ ...filters, service: e.target.value });
          }}
          className="input-field py-2 text-xs"
        >
          <option value="All">All Services</option>
          {services.map((s) => (
            <option key={s._id} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={filters.startDate}
          onChange={(e) => {
            setPage(1);
            setFilters({ ...filters, startDate: e.target.value });
          }}
          className="input-field py-2 text-xs"
          title="Start Date"
        />

        <input
          type="date"
          value={filters.endDate}
          onChange={(e) => {
            setPage(1);
            setFilters({ ...filters, endDate: e.target.value });
          }}
          className="input-field py-2 text-xs"
          title="End Date"
        />
      </div>

      {/* Leads Table */}
      <div className="overflow-hidden rounded-2xl border border-[#DCEAF7] bg-white shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-7 w-7 animate-spin text-[#08A9D5]" />
          </div>
        ) : leads.length === 0 ? (
          <div className="py-16 text-center text-sm text-slate-500">
            No enquiries match your current filters.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#DCEAF7] bg-[#F5F8FC] text-[#203B60]">
                <tr>
                  <th className="px-4 py-3 font-bold">Lead ID</th>
                  <th className="px-4 py-3 font-bold">Contact</th>
                  <th className="px-4 py-3 font-bold">Service &amp; Form</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-4 py-3 font-bold">Submitted</th>
                  <th className="px-4 py-3 text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.map((lead) => (
                  <tr key={lead._id} className="hover:bg-[#F5F8FC]/60">
                    <td className="px-4 py-3.5 font-mono font-bold text-[#08A9D5]">{lead.leadId}</td>
                    <td className="px-4 py-3.5">
                      <div className="font-bold text-[#203B60]">{lead.fullName}</div>
                      <div className="text-[11px] text-slate-500">{lead.email}</div>
                      <div className="text-[11px] text-slate-500">{lead.mobile}</div>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="font-semibold text-[#203B60]">{lead.serviceRequired}</div>
                      <span className="mt-1 inline-block rounded bg-[#EAF4FC] px-2 py-0.5 text-[10px] font-bold uppercase text-[#08A9D5]">
                        {lead.formType.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <select
                        value={lead.status}
                        onChange={(e) => handleQuickStatus(lead._id, e.target.value)}
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-bold focus:outline-none ${
                          STATUS_BADGE[lead.status] || 'bg-slate-50 text-slate-700'
                        }`}
                      >
                        {LEAD_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      <div>{new Date(lead.createdAt).toLocaleDateString()}</div>
                      {lead.followUpDate && (
                        <div className="mt-0.5 inline-flex items-center gap-1 text-[10px] font-semibold text-purple-600">
                          <Calendar className="h-3 w-3" />
                          Follow-up: {new Date(lead.followUpDate).toLocaleDateString()}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openLeadDetail(lead)}
                          className="rounded-lg border border-[#DCEAF7] p-1.5 text-[#08A9D5] hover:bg-[#EAF4FC]"
                          title="View & Edit Lead"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead._id)}
                          className="rounded-lg border border-red-100 p-1.5 text-red-500 hover:bg-red-50"
                          title="Delete Lead"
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

        {pagination.pages > 1 && (
          <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-xs">
            <span className="text-slate-500">
              Page {page} of {pagination.pages}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => p - 1)}
                className="rounded-lg border border-[#DCEAF7] px-3 py-1 font-semibold disabled:opacity-40"
              >
                Previous
              </button>
              <button
                type="button"
                disabled={page >= pagination.pages}
                onClick={() => setPage((p) => p + 1)}
                className="rounded-lg border border-[#DCEAF7] px-3 py-1 font-semibold disabled:opacity-40"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Lead Detail & Edit Modal */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#203B60]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between border-b border-slate-100 pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-[#08A9D5]">{selectedLead.leadId}</span>
                <h2 className="text-xl font-extrabold text-[#203B60]">
                  Lead Details — {selectedLead.fullName}
                </h2>
                <p className="text-xs text-slate-500">
                  Submitted on {new Date(selectedLead.createdAt).toLocaleString()} via{' '}
                  {selectedLead.formType} ({selectedLead.sourcePage})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                className="rounded-full bg-[#F5F8FC] p-2 text-slate-500 hover:text-[#203B60]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSaveLead} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Full Name</label>
                  <input
                    type="text"
                    value={editForm.fullName}
                    onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Email</label>
                  <input
                    type="email"
                    value={editForm.email}
                    onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Mobile</label>
                  <input
                    type="text"
                    value={editForm.mobile}
                    onChange={(e) => setEditForm({ ...editForm, mobile: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Company</label>
                  <input
                    type="text"
                    value={editForm.companyName}
                    onChange={(e) => setEditForm({ ...editForm, companyName: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Status</label>
                  <select
                    value={editForm.status}
                    onChange={(e) => setEditForm({ ...editForm, status: e.target.value })}
                    className="input-field"
                  >
                    {LEAD_STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Follow-up Date</label>
                  <input
                    type="date"
                    value={editForm.followUpDate}
                    onChange={(e) => setEditForm({ ...editForm, followUpDate: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Service</label>
                  <input
                    type="text"
                    value={editForm.serviceRequired}
                    onChange={(e) => setEditForm({ ...editForm, serviceRequired: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Budget</label>
                  <input
                    type="text"
                    value={editForm.projectBudget}
                    onChange={(e) => setEditForm({ ...editForm, projectBudget: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Project Description</label>
                <textarea
                  rows={3}
                  value={editForm.projectDescription}
                  onChange={(e) => setEditForm({ ...editForm, projectDescription: e.target.value })}
                  className="input-field"
                />
              </div>

              {/* Internal Notes */}
              <div className="rounded-2xl border border-[#DCEAF7] bg-[#F5F8FC] p-4">
                <h3 className="text-xs font-bold uppercase tracking-wide text-[#203B60]">
                  Internal Notes ({selectedLead.notes?.length || 0})
                </h3>
                {selectedLead.notes?.length > 0 && (
                  <div className="mt-2 max-h-36 space-y-2 overflow-y-auto">
                    {selectedLead.notes.map((n, i) => (
                      <div key={n._id || i} className="rounded-xl bg-white p-2.5 text-xs">
                        <div className="font-semibold text-[#203B60]">{n.text}</div>
                        <div className="mt-0.5 text-[10px] text-slate-400">
                          {n.addedBy} • {new Date(n.createdAt).toLocaleString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                <div className="mt-3 flex gap-2">
                  <input
                    type="text"
                    placeholder="Add a new internal follow-up note..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    className="input-field py-2 text-xs"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedLead(null)}
                  className="btn-outline px-5 py-2.5 text-xs"
                >
                  Close
                </button>
                <button type="submit" disabled={saving} className="btn-cyan px-6 py-2.5 text-xs">
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  Save Lead Updates
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

