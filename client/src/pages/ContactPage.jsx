import React, { useState } from 'react';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';
import LeadEnquiryForm from '../components/LeadEnquiryForm';

const FORM_TABS = [
  { id: 'contact', label: 'Contact Us', submit: 'Send Message' },
  { id: 'quote', label: 'Get a Free Quote', submit: 'Request Free Quote' },
  { id: 'callback', label: 'Request Callback', submit: 'Request Callback' },
  { id: 'consultation', label: 'Book Consultation', submit: 'Book Consultation' },
];

export default function ContactPage() {
  const { settings } = useSite();
  const [activeTab, setActiveTab] = useState('contact');
  const contact = settings?.contact || {};

  const whatsappUrl = contact.whatsappNumber
    ? `https://wa.me/${String(contact.whatsappNumber).replace(/\D/g, '')}?text=${encodeURIComponent(
        'Hello SAS Techs! I would like to discuss a website or web application project.'
      )}`
    : null;

  const currentTab = FORM_TABS.find((t) => t.id === activeTab) || FORM_TABS[0];

  return (
    <div>
      <SeoHead
        title="Contact Us | SAS Techs Web Development Agency"
        description="Contact SAS Techs for custom website development, web applications, e-commerce, quotes, callbacks, or project consultations."
      />

      <section className="bg-gradient-to-b from-[#EAF4FC] to-white py-14 sm:py-18">
        <div className="section-container text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#08A9D5] shadow-sm">
            Get In Touch
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-[#203B60] sm:text-5xl">
            Let&apos;s Build Something Impactful Together
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            Share your project vision, request an itemized quote, or schedule a free consultation with our team.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F8FC]/60 py-14">
        <div className="section-container grid gap-10 lg:grid-cols-12">
          {/* Contact Info Column */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#DCEAF7] bg-white p-7 shadow-card">
              <h2 className="text-2xl font-extrabold text-[#203B60]">Business Information</h2>
              <p className="mt-2 text-sm text-slate-600">
                Reach out directly by email, phone, or WhatsApp, or submit the enquiry form on this page.
              </p>

              <div className="mt-6 space-y-5">
                {contact.email && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#08A9D5]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-slate-500">Email</div>
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm font-bold text-[#203B60] hover:text-[#08A9D5]"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                )}

                {contact.phone && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#08A9D5]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-slate-500">Phone</div>
                      <a
                        href={`tel:${contact.phone}`}
                        className="text-sm font-bold text-[#203B60] hover:text-[#08A9D5]"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                )}

                {contact.address && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#08A9D5]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-slate-500">Office</div>
                      <p className="text-sm font-medium text-[#203B60]">{contact.address}</p>
                    </div>
                  </div>
                )}

                {contact.businessHours && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#08A9D5]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wide text-slate-500">
                        Business Hours
                      </div>
                      <p className="text-sm font-medium text-[#203B60]">{contact.businessHours}</p>
                    </div>
                  </div>
                )}
              </div>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-5 w-5" />
                  Chat on WhatsApp
                </a>
              )}
            </div>

            {/* Admin-configurable Google Maps integration */}
            {contact.googleMapsEmbedUrl ? (
              <div className="overflow-hidden rounded-3xl border border-[#DCEAF7] bg-white shadow-card">
                <iframe
                  title="SAS Techs Location Map"
                  src={contact.googleMapsEmbedUrl}
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            ) : (
              <div className="rounded-3xl border border-dashed border-[#08A9D5]/40 bg-[#EAF4FC]/60 p-6 text-center">
                <MapPin className="mx-auto h-7 w-7 text-[#08A9D5]" />
                <p className="mt-2 text-sm font-bold text-[#203B60]">Google Maps Integration Ready</p>
                <p className="mt-1 text-xs text-slate-600">
                  Administrators can configure your verified Google Maps embed URL in Admin Settings &rarr; Contact Information.
                </p>
              </div>
            )}
          </div>

          {/* Enquiry Form Column */}
          <div className="rounded-3xl border border-[#DCEAF7] bg-white p-6 shadow-glass sm:p-8 lg:col-span-7">
            <div className="mb-6 flex flex-wrap gap-2 border-b border-slate-100 pb-4">
              {FORM_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                    activeTab === tab.id
                      ? 'bg-[#08A9D5] text-white shadow-sm'
                      : 'bg-[#F5F8FC] text-[#203B60] hover:bg-[#EAF4FC]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <LeadEnquiryForm formType={currentTab.id} submitLabel={currentTab.submit} />
          </div>
        </div>
      </section>
    </div>
  );
}

