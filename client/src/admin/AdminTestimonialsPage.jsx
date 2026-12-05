import React, { useCallback, useEffect, useState } from 'react';
import { Edit3, Loader2, Plus, Star, Trash2, X } from 'lucide-react';
import adminApi from '../services/adminApi';
import { getApiErrorMessage } from '../services/api';
import { useSite } from '../context/SiteContext';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

const EMPTY = {
  clientName: '',
  role: '',
  company: '',
  industry: '',
  quote: '',
  rating: 5,
  published: true,
};

export default function AdminTestimonialsPage() {
  const { showToast } = useToast();
  const { refreshSiteData } = useSite();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/admin/testimonials');
      setItems(res.data.testimonials || []);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    load();
  }, [load]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingId) {
        await adminApi.put(`/testimonials/${editingId}`, form);
        showToast('Testimonial updated.', 'success');
      } else {
        await adminApi.post('/testimonials', form);
        showToast('Testimonial added.', 'success');
      }
      setModalOpen(false);
      load();
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this testimonial?')) return;
    try {
      await adminApi.delete(`/testimonials/${id}`);
      showToast('Testimonial deleted.', 'success');
      load();
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  return (
    <div className="space-y-6">
      <SeoHead title="Testimonials | SAS Techs Admin" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#203B60]">Client Testimonials</h1>
          <p className="text-sm text-slate-500">Manage client reviews displayed on the public website.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY);
            setModalOpen(true);
          }}
          className="btn-cyan px-4 py-2.5 text-xs"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#08A9D5]" />
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div key={item._id} className="flex flex-col justify-between rounded-2xl border border-[#DCEAF7] bg-white p-5 shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#FFB800]">
                    {Array.from({ length: item.rating || 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      item.published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {item.published ? 'Published' : 'Hidden'}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-slate-600">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <div>
                  <div className="text-xs font-bold text-[#203B60]">{item.clientName}</div>
                  <div className="text-[11px] text-slate-400">
                    {[item.role, item.company].filter(Boolean).join(' • ')}
                  </div>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId(item._id);
                      setForm({
                        clientName: item.clientName || '',
                        role: item.role || '',
                        company: item.company || '',
                        industry: item.industry || '',
                        quote: item.quote || '',
                        rating: item.rating || 5,
                        published: Boolean(item.published),
                      });
                      setModalOpen(true);
                    }}
                    className="rounded-lg border border-[#DCEAF7] p-1.5 text-[#08A9D5]"
                  >
                    <Edit3 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item._id)}
                    className="rounded-lg border border-red-100 p-1.5 text-red-500"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#203B60]/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-extrabold text-[#203B60]">
                {editingId ? 'Edit Testimonial' : 'Add Testimonial'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-full p-1.5 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="mt-4 space-y-3">
              <input
                type="text"
                placeholder="Client Name *"
                value={form.clientName}
                onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                className="input-field"
                required
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="Role / Title"
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="input-field"
                />
                <input
                  type="text"
                  placeholder="Company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="input-field"
                />
              </div>
              <textarea
                rows={4}
                placeholder="Client Review Quote *"
                value={form.quote}
                onChange={(e) => setForm({ ...form, quote: e.target.value })}
                className="input-field"
                required
              />
              <div className="flex items-center justify-between">
                <select
                  value={form.rating}
                  onChange={(e) => setForm({ ...form, rating: Number(e.target.value) })}
                  className="input-field w-32"
                >
                  {[5, 4, 3, 2, 1].map((r) => (
                    <option key={r} value={r}>
                      {r} Stars
                    </option>
                  ))}
                </select>
                <label className="inline-flex items-center gap-2 text-xs font-semibold">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  />
                  Published
                </label>
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline px-4 py-2 text-xs">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn-cyan px-5 py-2 text-xs">
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

