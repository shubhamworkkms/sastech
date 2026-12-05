import React, { useEffect, useState } from 'react';
import { Loader2, Save } from 'lucide-react';
import adminApi from '../services/adminApi';
import { getApiErrorMessage } from '../services/api';
import { useSite } from '../context/SiteContext';
import { useToast } from '../context/ToastContext';
import SeoHead from '../components/SeoHead';

export default function AdminContentPage() {
  const { showToast } = useToast();
  const { refreshSiteData } = useSite();
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const res = await adminApi.get('/settings');
        setSettings(res.data.settings);
      } catch (err) {
        showToast(getApiErrorMessage(err), 'error');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [showToast]);

  function updateSection(section, field, value) {
    setSettings((prev) => ({
      ...prev,
      [section]: {
        ...(prev[section] || {}),
        [field]: value,
      },
    }));
  }

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      await adminApi.put('/settings', {
        announcementBar: settings.announcementBar,
        hero: settings.hero,
        about: settings.about,
        contact: settings.contact,
        socialLinks: settings.socialLinks,
        footer: settings.footer,
        seo: settings.seo,
      });
      showToast('Website content saved successfully.', 'success');
      refreshSiteData();
    } catch (err) {
      showToast(getApiErrorMessage(err), 'error');
    } finally {
      setSaving(false);
    }
  }

  if (loading || !settings) {
    return (
      <div className="flex justify-center py-16">
        <Loader2 className="h-7 w-7 animate-spin text-[#08A9D5]" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSave} className="space-y-6">
      <SeoHead title="Website Content CMS | SAS Techs Admin" />

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#203B60]">Website Content Management</h1>
          <p className="text-sm text-slate-500">
            Update homepage hero, announcement bar, about copy, contact details, Google Maps, social links, and footer.
          </p>
        </div>
        <button type="submit" disabled={saving} className="btn-cyan px-6 py-2.5 text-xs">
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save All Changes
        </button>
      </div>

      {/* Announcement & Hero */}
      <div className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-[#203B60]">Announcement Bar &amp; Hero Section</h2>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <input
            type="checkbox"
            checked={Boolean(settings.announcementBar?.enabled)}
            onChange={(e) => updateSection('announcementBar', 'enabled', e.target.checked)}
          />
          <span>Show Top Announcement Bar</span>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <input
            type="text"
            placeholder="Announcement Text"
            value={settings.announcementBar?.text || ''}
            onChange={(e) => updateSection('announcementBar', 'text', e.target.value)}
            className="input-field sm:col-span-2"
          />
          <input
            type="text"
            placeholder="Link Text"
            value={settings.announcementBar?.linkText || ''}
            onChange={(e) => updateSection('announcementBar', 'linkText', e.target.value)}
            className="input-field"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Hero Heading</label>
            <input
              type="text"
              value={settings.hero?.heading || ''}
              onChange={(e) => updateSection('hero', 'heading', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Hero Badge</label>
            <input
              type="text"
              value={settings.hero?.badge || ''}
              onChange={(e) => updateSection('hero', 'badge', e.target.value)}
              className="input-field"
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Hero Description</label>
          <textarea
            rows={2}
            value={settings.hero?.description || ''}
            onChange={(e) => updateSection('hero', 'description', e.target.value)}
            className="input-field"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Primary CTA Text</label>
            <input
              type="text"
              value={settings.hero?.primaryCtaText || ''}
              onChange={(e) => updateSection('hero', 'primaryCtaText', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Secondary CTA Text</label>
            <input
              type="text"
              value={settings.hero?.secondaryCtaText || ''}
              onChange={(e) => updateSection('hero', 'secondaryCtaText', e.target.value)}
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-[#203B60]">About Section</h2>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">About Heading</label>
          <input
            type="text"
            value={settings.about?.heading || ''}
            onChange={(e) => updateSection('about', 'heading', e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Company Introduction</label>
          <textarea
            rows={2}
            value={settings.about?.intro || ''}
            onChange={(e) => updateSection('about', 'intro', e.target.value)}
            className="input-field"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-semibold text-slate-600">Our Story</label>
          <textarea
            rows={3}
            value={settings.about?.story || ''}
            onChange={(e) => updateSection('about', 'story', e.target.value)}
            className="input-field"
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Mission</label>
            <textarea
              rows={2}
              value={settings.about?.mission || ''}
              onChange={(e) => updateSection('about', 'mission', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Vision</label>
            <textarea
              rows={2}
              value={settings.about?.vision || ''}
              onChange={(e) => updateSection('about', 'vision', e.target.value)}
              className="input-field"
            />
          </div>
        </div>
      </div>

      {/* Contact, Maps, Social & Footer */}
      <div className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm space-y-4">
        <h2 className="text-base font-bold text-[#203B60]">Contact Info, Google Maps &amp; Footer</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Business Email</label>
            <input
              type="email"
              value={settings.contact?.email || ''}
              onChange={(e) => updateSection('contact', 'email', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Phone</label>
            <input
              type="text"
              value={settings.contact?.phone || ''}
              onChange={(e) => updateSection('contact', 'phone', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">WhatsApp Number (digits)</label>
            <input
              type="text"
              value={settings.contact?.whatsappNumber || ''}
              onChange={(e) => updateSection('contact', 'whatsappNumber', e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Office Address</label>
            <input
              type="text"
              value={settings.contact?.address || ''}
              onChange={(e) => updateSection('contact', 'address', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Google Maps Embed URL</label>
            <input
              type="url"
              placeholder="https://www.google.com/maps/embed?pb=..."
              value={settings.contact?.googleMapsEmbedUrl || ''}
              onChange={(e) => updateSection('contact', 'googleMapsEmbedUrl', e.target.value)}
              className="input-field"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <input
            type="url"
            placeholder="LinkedIn URL"
            value={settings.socialLinks?.linkedin || ''}
            onChange={(e) => updateSection('socialLinks', 'linkedin', e.target.value)}
            className="input-field"
          />
          <input
            type="url"
            placeholder="GitHub URL"
            value={settings.socialLinks?.github || ''}
            onChange={(e) => updateSection('socialLinks', 'github', e.target.value)}
            className="input-field"
          />
          <input
            type="url"
            placeholder="Instagram URL"
            value={settings.socialLinks?.instagram || ''}
            onChange={(e) => updateSection('socialLinks', 'instagram', e.target.value)}
            className="input-field"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Footer Tagline</label>
            <input
              type="text"
              value={settings.footer?.tagline || ''}
              onChange={(e) => updateSection('footer', 'tagline', e.target.value)}
              className="input-field"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-600">Copyright Text</label>
            <input
              type="text"
              value={settings.footer?.copyrightText || ''}
              onChange={(e) => updateSection('footer', 'copyrightText', e.target.value)}
              className="input-field"
            />
          </div>
        </div>
      </div>
    </form>
  );
}

