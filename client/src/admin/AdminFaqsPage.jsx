import React, { useCallback, useEffect, useState } from 'react';
import { Edit3, Loader2, Plus, Trash2, X } from 'lucide-react';
import adminApi from '../services/adminApi';
import { getApiErrorMessage } from '../services/api';
import { useSite } from '../context/SiteContext';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

const EMPTY = { question: '', answer: '', category: 'General', published: true, displayOrder: 0 };

export default function AdminFaqsPage() {
  const { showToast } = useToast();
  const { refreshSiteData } = useSite();
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/admin/faqs');
      setFaqs(res.data.faqs || []);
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
        await adminApi.put(`/faqs/${editingId}`, form);
        showToast('FAQ updated.', 'success');
      } else {
        await adminApi.post('/faqs', form);
        showToast('FAQ created.', 'success');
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
    if (!window.confirm('Delete this FAQ?')) return;
    try {
      await adminApi.delete(`/faqs/${id}`);
      showToast('FAQ deleted.', 'success');
      load();
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  return (
    <div className="space-y-6">
      <SeoHead title="FAQ Management | SAS Techs Admin" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#203B60]">FAQ Management</h1>
          <p className="text-sm text-slate-500">Manage questions and answers shown on the homepage.</p>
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
          Add FAQ
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#08A9D5]" />
        </div>
      ) : (
        <div className="space-y-3">
          {faqs.map((faq) => (
            <div key={faq._id} className="flex items-start justify-between gap-4 rounded-2xl border border-[#DCEAF7] bg-white p-5 shadow-sm">
              <div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#EAF4FC] px-2.5 py-0.5 text-[10px] font-bold text-[#08A9D5]">
                    {faq.category}
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {faq.published ? 'Published' : 'Hidden'}
                  </span>
                </div>
                <h2 className="mt-1.5 text-sm font-bold text-[#203B60]">{faq.question}</h2>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
              <div className="flex shrink-0 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(faq._id);
                    setForm({
                      question: faq.question || '',
                      answer: faq.answer || '',
                      category: faq.category || 'General',
                      published: Boolean(faq.published),
                      displayOrder: faq.displayOrder || 0,
                    });
                    setModalOpen(true);
                  }}
                  className="rounded-lg border border-[#DCEAF7] p-1.5 text-[#08A9D5]"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(faq._id)}
                  className="rounded-lg border border-red-100 p-1.5 text-red-500"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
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
                {editingId ? 'Edit FAQ' : 'Add FAQ'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-full p-1.5 text-slate-400">
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="mt-4 space-y-3">
              <input
                type="text"
                placeholder="Question *"
                value={form.question}
                onChange={(e) => setForm({ ...form, question: e.target.value })}
                className="input-field"
                required
              />
              <textarea
                rows={4}
                placeholder="Answer *"
                value={form.answer}
                onChange={(e) => setForm({ ...form, answer: e.target.value })}
                className="input-field"
                required
              />
              <div className="flex items-center justify-between gap-3">
                <input
                  type="text"
                  placeholder="Category"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="input-field"
                />
                <label className="inline-flex shrink-0 items-center gap-2 text-xs font-semibold">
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
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Save FAQ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

