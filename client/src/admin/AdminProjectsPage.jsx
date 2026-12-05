import React, { useCallback, useEffect, useState } from 'react';
import { Edit3, ExternalLink, Eye, EyeOff, Loader2, Plus, Trash2, Upload, X } from 'lucide-react';
import adminApi from '../services/adminApi';
import { getApiErrorMessage, resolveMediaUrl } from '../services/api';
import { useSite } from '../context/SiteContext';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

const EMPTY_PROJECT = {
  title: '',
  category: 'Web Application',
  shortDescription: '',
  description: '',
  technologies: '',
  deliverables: '',
  liveUrl: '',
  clientIndustry: '',
  coverImageUrl: '',
  featured: false,
  published: true,
};

export default function AdminProjectsPage() {
  const { showToast } = useToast();
  const { refreshSiteData } = useSite();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [coverFile, setCoverFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);
  const [saving, setSaving] = useState(false);

  const loadProjects = useCallback(async () => {
    setLoading(true);
    try {
      const res = await adminApi.get('/projects/admin/all');
      setProjects(res.data.projects || []);
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setLoading(false);
    }
  }, [showToast]);

  useEffect(() => {
    loadProjects();
  }, [loadProjects]);

  function openNewModal() {
    setEditingId(null);
    setForm(EMPTY_PROJECT);
    setCoverFile(null);
    setGalleryFiles([]);
    setModalOpen(true);
  }

  function openEditModal(p) {
    setEditingId(p._id);
    setForm({
      title: p.title || '',
      category: p.category || '',
      shortDescription: p.shortDescription || '',
      description: p.description || '',
      technologies: (p.technologies || []).join(', '),
      deliverables: (p.deliverables || []).join(', '),
      liveUrl: p.liveUrl || '',
      clientIndustry: p.clientIndustry || '',
      coverImageUrl: p.coverImage || '',
      featured: Boolean(p.featured),
      published: Boolean(p.published),
    });
    setCoverFile(null);
    setGalleryFiles([]);
    setModalOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, String(v)));
      if (coverFile) fd.append('coverImage', coverFile);
      for (const file of galleryFiles) {
        fd.append('galleryImages', file);
      }

      if (editingId) {
        await adminApi.put(`/projects/${editingId}`, fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        showToast('Project updated.', 'success');
      } else {
        await adminApi.post('/projects', fd, {
          headers: { 'Content-Type': 'multipart/form-data' },
        });
        showToast('Project created.', 'success');
      }
      setModalOpen(false);
      loadProjects();
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  }

  async function handleTogglePublish(project) {
    try {
      await adminApi.put(`/projects/${project._id}`, { published: !project.published });
      showToast(`Project ${project.published ? 'unpublished' : 'published'}.`, 'success');
      loadProjects();
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this project?')) return;
    try {
      await adminApi.delete(`/projects/${id}`);
      showToast('Project deleted.', 'success');
      loadProjects();
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    }
  }

  return (
    <div className="space-y-6">
      <SeoHead title="Project Management | SAS Techs Admin" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#203B60]">Project Management</h1>
          <p className="text-sm text-slate-500">Add, edit, upload images, and publish portfolio case studies.</p>
        </div>
        <button type="button" onClick={openNewModal} className="btn-cyan px-4 py-2.5 text-xs">
          <Plus className="h-4 w-4" />
          Add New Project
        </button>
      </div>

      {loading ? (
        <div className="flex justify-center py-16">
          <Loader2 className="h-7 w-7 animate-spin text-[#08A9D5]" />
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => (
            <div key={p._id} className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCEAF7] bg-white shadow-sm">
              <div>
                <div className="relative h-44 bg-[#EAF4FC]">
                  <img
                    src={resolveMediaUrl(p.coverImage) || '/images/projects/healthcare-portal.svg'}
                    alt={p.title}
                    className="h-full w-full object-cover"
                  />
                  <span
                    className={`absolute right-3 top-3 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      p.published ? 'bg-emerald-500 text-white' : 'bg-slate-700 text-white'
                    }`}
                  >
                    {p.published ? 'Published' : 'Draft'}
                  </span>
                </div>
                <div className="p-5">
                  <span className="text-[11px] font-bold uppercase text-[#08A9D5]">{p.category}</span>
                  <h2 className="mt-1 text-lg font-bold text-[#203B60]">{p.title}</h2>
                  <p className="mt-1.5 line-clamp-2 text-xs text-slate-600">{p.shortDescription}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    {(p.technologies || []).slice(0, 4).map((t) => (
                      <span key={t} className="rounded bg-[#F5F8FC] px-2 py-0.5 text-[10px] font-semibold">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-slate-100 px-5 py-3">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEditModal(p)}
                    className="rounded-lg border border-[#DCEAF7] p-1.5 text-[#08A9D5] hover:bg-[#EAF4FC]"
                    title="Edit"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTogglePublish(p)}
                    className="rounded-lg border border-[#DCEAF7] p-1.5 text-[#203B60] hover:bg-[#F5F8FC]"
                    title={p.published ? 'Unpublish' : 'Publish'}
                  >
                    {p.published ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p._id)}
                    className="rounded-lg border border-red-100 p-1.5 text-red-500 hover:bg-red-50"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-xs font-semibold text-[#08A9D5] hover:underline">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#203B60]/50 p-4 backdrop-blur-sm">
          <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="text-xl font-extrabold text-[#203B60]">
                {editingId ? 'Edit Project' : 'Add New Project'}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} className="rounded-full p-2 text-slate-400 hover:bg-slate-100">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Project Title *</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="input-field"
                    required
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Category *</label>
                  <input
                    type="text"
                    placeholder="E-commerce, Healthcare, SaaS..."
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="input-field"
                    required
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
                <label className="mb-1 block text-xs font-semibold text-slate-600">Full Description *</label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Technologies (comma-separated)
                  </label>
                  <input
                    type="text"
                    placeholder="React.js, Node.js, MongoDB"
                    value={form.technologies}
                    onChange={(e) => setForm({ ...form, technologies: e.target.value })}
                    className="input-field"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">Live Project URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com"
                    value={form.liveUrl}
                    onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-600">
                  Deliverables (comma-separated)
                </label>
                <input
                  type="text"
                  placeholder="Custom UI, REST API, Admin Panel"
                  value={form.deliverables}
                  onChange={(e) => setForm({ ...form, deliverables: e.target.value })}
                  className="input-field"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Upload Cover Image
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-[#08A9D5] bg-[#EAF4FC]/40 px-4 py-2.5 text-xs font-semibold text-[#203B60]">
                    <Upload className="h-4 w-4 text-[#08A9D5]" />
                    <span>{coverFile ? coverFile.name : 'Choose cover image...'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => setCoverFile(e.target.files?.[0] || null)}
                      className="hidden"
                    />
                  </label>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600">
                    Gallery Images (up to 5)
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-[#F5F8FC] px-4 py-2.5 text-xs font-semibold text-[#203B60]">
                    <Upload className="h-4 w-4 text-[#08A9D5]" />
                    <span>
                      {galleryFiles.length > 0 ? `${galleryFiles.length} file(s) selected` : 'Choose gallery images...'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={(e) => setGalleryFiles(Array.from(e.target.files || []))}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap gap-6 pt-1 text-xs font-semibold text-[#203B60]">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={form.featured}
                    onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                    className="h-4 w-4 rounded text-[#08A9D5]"
                  />
                  Featured on Homepage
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
                  {editingId ? 'Save Project' : 'Create Project'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

