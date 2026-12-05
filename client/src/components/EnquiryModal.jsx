import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import LeadEnquiryForm from './LeadEnquiryForm';

const MODAL_META = {
  quote: {
    badge: 'Free Proposal',
    title: 'Get a Free Project Quote',
    subtitle: 'Share your project requirements and receive a clear, tailored estimate.',
    submitLabel: 'Request Free Quote',
  },
  callback: {
    badge: 'Quick Callback',
    title: 'Request a Callback',
    subtitle: 'Leave your contact details and our engineering advisor will call you back.',
    submitLabel: 'Request Callback',
  },
  consultation: {
    badge: 'Strategy Session',
    title: 'Book a Free Consultation',
    subtitle: 'Discuss your architecture, timeline, and growth goals with our specialists.',
    submitLabel: 'Book Consultation',
  },
  service_enquiry: {
    badge: 'Service Enquiry',
    title: 'Enquire About This Service',
    subtitle: 'Tell us how we can tailor this solution for your business.',
    submitLabel: 'Send Service Enquiry',
  },
};

export default function EnquiryModal() {
  const { enquiryModal, closeEnquiryModal } = useSite();
  const meta = MODAL_META[enquiryModal.formType] || MODAL_META.quote;

  return (
    <AnimatePresence>
      {enquiryModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeEnquiryModal}
            className="absolute inset-0 bg-[#203B60]/55 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            className="relative z-10 max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/80 bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={closeEnquiryModal}
              className="absolute right-5 top-5 rounded-full bg-[#F5F8FC] p-2 text-slate-500 hover:bg-[#EAF4FC] hover:text-[#203B60]"
              aria-label="Close modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4FC] px-3 py-1 text-xs font-semibold text-[#08A9D5]">
                <Sparkles className="h-3.5 w-3.5" />
                {meta.badge}
              </span>
              <h2 className="mt-2.5 text-2xl font-bold text-[#203B60]">
                {enquiryModal.title || meta.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">{meta.subtitle}</p>
            </div>

            <LeadEnquiryForm
              formType={enquiryModal.formType}
              defaultService={enquiryModal.defaultService}
              submitLabel={meta.submitLabel}
            />
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

