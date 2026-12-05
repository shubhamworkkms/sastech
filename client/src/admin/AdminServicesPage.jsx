import React, { useCallback, useEffect, useState } from 'react';
import { Edit3, Eye, EyeOff, Loader2, Plus, Trash2, Upload, X } from 'lucide-react';
import adminApi from '../services/adminApi';
import { getApiErrorMessage, resolveMediaUrl } from '../services/api';
import { useSite } from '../context/SiteContext';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

const EMPTY_SERVICE = {
  title: '',
  category: 'Web Development',
  iconName: 'Code2',
  shortDescription: '',
  description: '',
  features: '',
  benefits: '',
  featured: false,
  published: true,
  displayOrder: 0,
};

export default function AdminServicesPage() {
  const { showToast } = useToast();
  const { refreshSiteData } = useSite();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [imageFile, setImageFile] = useState(null);
  const [saving, setSaving] = useState(false);

  const loadServices = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/services/admin/all');
      setServices(res.data.services || []);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadServices();
  }, [loadServices]);

  function openNew() {
    setEditingId(null);
    setForm(EMPTY_SERVICE);
    setImageFile(null);
    setModalOpen(true);
  }

  function openEdit(s) {
    setEditingId(s._id);
    setForm({
      title: s.title || '',
      category: s.category || 'Web Development',
      iconName: s.iconName || 'Code2',
      shortDescription: s.shortDescription || '',
      description: s.description || '',
      features: (s.features || []).join('\n'),
      benefits: (s.benefits || []).join('\n'),
      featured: Boolean(s.featured),
      published: Boolean(s.published),
      displayOrder: s.displayOrder || 0,
    });
    setImageFile(null);
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      fd.append('title', form.title);
      fd.append('category', form.category);
      fd.append('iconName', form.iconName);
      fd.append('shortDescription', form.shortDescription);
      fd.append('description', form.description);
      fd.append('features', JSON.stringify(form.features.split('\n').map((x) => x.trim()).filter(Boolean)));
      fd.append('benefits', JSON.stringify(form.benefits.split('\n').map((x) => x.trim()).filter(Boolean)));
      fd.append('featured', String(form.featured));
      fd.append('published', String(form.published));
      fd.append('displayOrder', String(form.displayOrder));
      if (imageFile) fd.append('image', imageFile);

      if (editingId) {
        await adminApi.put(`/services/${editingId}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        showToast('Service updated.', 'success');
      } else {
        await adminApi.post('/services', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        showToast('Service created.', 'success');
      }
      setModalOpen(false);
      loadServices();
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublish(service) {
    try {
      await adminApi.put(`/services/${service._id}`, { published: !service.published });
      showToast(`Service ${service.published ? 'unpublished' : 'published'}.`, 'success');
      loadServices();
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this service?')) return;
    try {
      await adminApi.delete(`/services/${id}`);
      showToast('Service deleted.', 'success');
      loadServices();
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  return (
    <div className="space-y-6">
      <SeoHead title="Service Management | SAS Techs Admin" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#203B60]">Service Management</h1>
          <p className="text-sm text-slate-500">Manage service offerings, descriptions, features, images, and visibility.</p>
        </div>
        <button type="button" onClick={openNew} className="btn-cyan px-4 py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add New Service
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#08A9D5]" />
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#DCEAF7] bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#DCEAF7] bg-[#F5F8FC] text-[#203B60]">
                <tr>
                  <th className="px-4 py-3 font-bold">Service</th>
                  <th className="px-4 py-3 font-bold">Category</th>
                  <th className="px-4 py-3 font-bold">Status</th>
                  <th className="px-4 py-3 text-right font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {services.map((s) => (
                  <tr key={s._id} className="hover:bg-[#F5F8FC]/60">
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <img
                          src={resolveMediaUrl(s.imageUrl) || '/images/services/custom-web.svg'}
                          alt={s.title}
                          className="h-10 w-14 rounded-lg object-cover border border-[#DCEAF7]"
                        />
                        <div>
                          <div className="font-bold text-[#203B60]">{s.title}</div>
                          <div className="line-clamp-1 max-w-md text-[11px] text-slate-500">
                            {s.shortDescription}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 font-semibold text-slate-600">{s.category}</td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          s.published ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {s.published ? 'Published' : 'Hidden'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(s)}
                          className="rounded-lg border border-[#DCEAF7] p-1.5 text-[#08A9D5] hover:bg-[#EAF4FC]"
                          title="Edit"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(s)}
                          className="rounded-lg border border-[#DCEAF7] p-1.5 text-[#203B60] hover:bg-[#F5F8FC]"
                          title={s.published ? 'Unpublish' : 'Publish'}
                        >
                          {s.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(s._id)}
                          className="rounded-lg border border-red-100 p-1.5 text-red-500 hover:bg-red-50"
                          title="Delete"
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
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#203B60]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-xl font-extrabold text-[#203B60]">
                {editingId ? 'Edit Service' : 'Add Service'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-full p-2 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Service Title *</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Category</label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Short Description *</label>
                <input
                  type="text"
                  value={form.shortDescription}
                  onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Detailed Description *</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Features (one per line)</label>
                  <textarea
                    rows={4}
                    value={form.features}
                    onChange={(e) => setForm({ ...form, features: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Benefits (one per line)</label>
                  <textarea
                    rows={4}
                    value={form.benefits}
                    onChange={(e) => setForm({ ...form, benefits: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">Upload Service Image</label>
                <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#08A9D5] bg-[#EAF4FC]/40 px-4 py-2.5 text-xs font-semibold text-[#203B60]">
                  <Upload className="h-4 w-4 text-[#08A9D5]" />
                  <span>{imageFile ? imageFile.name : 'Choose image file...'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-6 text-xs font-semibold text-[#203B60]">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 rounded text-[#08A9D5]"
                  />
                  Featured
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.published}
                    onChange={(e) => setForm({ ...form, published: e.target.checked })}
                    className="h-4 w-4 rounded text-[#08A9D5]"
                  />
                  Published
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={() => setModalOpen(false)} className="btn-outline px-5 py-2.5 text-xs">
                  Cancel
                </button>
                <button type="submit" disabled={saving} className="btn-cyan px-6 py-2.5 text-xs">
                  {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  {editingId ? 'Save Service' : 'Create Service'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

