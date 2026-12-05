import React, { useEffect, useState } from 'react';
import { CheckCircle2, Loader2, Send, ShieldCheck } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import api, { getApiErrorMessage } from '../services/api';
import { useSite } from '../context/SiteContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const BUDGET_OPTIONS = [
  'Under ₹25,000 / $300',
  '₹25,000 – ₹75,000 / $300 – $900',
  '₹75,000 – ₹2,00,000 / $900 – $2,500',
  '₹2,00,000+ / $2,500+',
  'Need Consultation to Estimate',
];

const FALLBACK_SERVICES = [
  'Custom Website Development',
  'Business Website Development',
  'E-commerce Development',
  'WordPress Development',
  'React.js Development',
  'PHP Development',
  'Laravel Development',
  'MERN Stack Development',
  'Web Application Development',
  'UI/UX Design',
  'Website Redesign',
  'Website Maintenance',
  'SEO-Friendly Website Development',
  'API Integration',
];

export default function LeadEnquiryForm({
  formType = 'contact',
  defaultService = '',
  submitLabel = 'Submit Enquiry',
  compact = false,
  onSuccess,
}) {
  const { services } = useSite();
  const { user } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();

  const serviceOptions = services.length > 0 ? services.map((s) => s.title) : FALLBACK_SERVICES;

  const [formData, setFormData] = useState({
    fullName: user?.name || '',
    email: user?.email || '',
    mobile: user?.phone || '',
    companyName: user?.company || '',
    serviceRequired: defaultService || serviceOptions[0] || 'Custom Website Development',
    projectBudget: BUDGET_OPTIONS[1],
    preferredDate: '',
    projectDescription: '',
    websiteHoney: '',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedLead, setSubmittedLead] = useState(null);

  useEffect(() => {
    if (defaultService) {
      setFormData((prev) => ({ ...prev, serviceRequired: defaultService }));
    }
  }, [defaultService]);

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        email: prev.email || user.email || '',
        mobile: prev.mobile || user.phone || '',
        companyName: prev.companyName || user.company || '',
      }));
    }
  }, [user]);

  function validate() {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const digits = formData.mobile.replace(/[\s\-().+]/g, '');
    if (!/^\d{7,15}$/.test(digits)) {
      nextErrors.mobile = 'Please enter a valid 7–15 digit mobile number.';
    }
    if (!formData.serviceRequired) {
      nextErrors.serviceRequired = 'Please select a service.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      const res = await api.post('/leads', {
        ...formData,
        formType,
        sourcePage: location.pathname,
      });

      setSubmittedLead(res.data.lead);
      showToast(res.data.message || 'Enquiry submitted successfully!', 'success');
      if (onSuccess) onSuccess(res.data.lead);
    } catch (err) {
      const msg = getApiErrorMessage(err, 'Unable to submit your enquiry. Please try again.');
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedLead) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CheckCircle2 className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-bold text-[#203B60]">Enquiry Received!</h3>
        <p className="mt-2 text-sm text-slate-600">
          Thank you, <span className="font-semibold text-[#203B60]">{submittedLead.fullName}</span>. Our team has
          received your request for{' '}
          <span className="font-semibold text-[#08A9D5]">{submittedLead.serviceRequired}</span>.
        </p>
        <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-4 py-2 text-xs font-semibold text-[#203B60]">
          <span>Reference ID:</span>
          <span className="font-mono text-sm text-[#08A9D5]">{submittedLead.leadId}</span>
        </div>
        <div className="mt-5">
          <button
            type="button"
            onClick={() => {
              setSubmittedLead(null);
              setFormData((prev) => ({ ...prev, projectDescription: '', preferredDate: '' }));
            }}
            className="text-sm font-semibold text-[#08A9D5] hover:underline"
          >
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`honey-${formType}`}>Website</label>
        <input
          id={`honey-${formType}`}
          type="text"
          name="websiteHoney"
          tabIndex={-1}
          autoComplete="off"
          value={formData.websiteHoney}
          onChange={(e) => setFormData({ ...formData, websiteHoney: e.target.value })}
        />
      </div>

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#203B60]/80">
            Full Name *
          </label>
          <input
            type="text"
            placeholder="Your full name"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className={`input-field ${errors.fullName ? 'border-red-400' : ''}`}
            required
          />
          {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#203B60]/80">
            Email Address *
          </label>
          <input
            type="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className={`input-field ${errors.email ? 'border-red-400' : ''}`}
            required
          />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#203B60]/80">
            Mobile Number *
          </label>
          <input
            type="tel"
            placeholder="+91 98765 43210"
            value={formData.mobile}
            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            className={`input-field ${errors.mobile ? 'border-red-400' : ''}`}
            required
          />
          {errors.mobile && <p className="mt-1 text-xs text-red-600">{errors.mobile}</p>}
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#203B60]/80">
            Company Name
          </label>
          <input
            type="text"
            placeholder="Your company or organization"
            value={formData.companyName}
            onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
            className="input-field"
          />
        </div>
      </div>

      <div className={`grid gap-4 ${compact ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#203B60]/80">
            Service Required *
          </label>
          <select
            value={formData.serviceRequired}
            onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
            className="input-field"
          >
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
            <option value="Other Custom Solution">Other Custom Solution</option>
          </select>
        </div>

        {formType === 'callback' || formType === 'consultation' ? (
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#203B60]/80">
              Preferred Date &amp; Time
            </label>
            <input
              type="text"
              placeholder="e.g., Tomorrow 3:00 PM IST"
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              className="input-field"
            />
          </div>
        ) : (
          <div>
            <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#203B60]/80">
              Project Budget
            </label>
            <select
              value={formData.projectBudget}
              onChange={(e) => setFormData({ ...formData, projectBudget: e.target.value })}
              className="input-field"
            >
              {BUDGET_OPTIONS.map((budget) => (
                <option key={budget} value={budget}>
                  {budget}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {formType === 'consultation' && (
        <div>
          <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#203B60]/80">
            Estimated Budget
          </label>
          <select
            value={formData.projectBudget}
            onChange={(e) => setFormData({ ...formData, projectBudget: e.target.value })}
            className="input-field"
          >
            {BUDGET_OPTIONS.map((budget) => (
              <option key={budget} value={budget}>
                {budget}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-[#203B60]/80">
          Project Description
        </label>
        <textarea
          rows={compact ? 3 : 4}
          placeholder="Tell us about your website goals, key features, timeline, or reference links..."
          value={formData.projectDescription}
          onChange={(e) => setFormData({ ...formData, projectDescription: e.target.value })}
          className="input-field resize-none"
        />
      </div>

      <button type="submit" disabled={submitting} className="btn-cyan w-full py-3.5 text-base">
        {submitting ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" />
            Submitting Enquiry...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            {submitLabel}
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
        <ShieldCheck className="h-4 w-4 text-[#08A9D5]" />
        <span>No account required. Your details remain private and confidential.</span>
      </div>
    </form>
  );
}

