import React from 'react';
import {
  Factory,
  HardHat,
  Building,
  HeartPulse,
  GraduationCap,
  ShoppingCart,
  Plane,
  Hotel,
  Rocket,
  Briefcase,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';

const INDUSTRIES_DATA = [
  {
    name: 'Manufacturing',
    icon: Factory,
    summary: 'B2B product catalogs, technical spec filters, dealer portals, and multi-item RFQ enquiry workflows.',
    points: ['B2B Product Catalogs', 'Request-for-Quote (RFQ) Portals', 'Distributor Dashboards'],
  },
  {
    name: 'Construction',
    icon: HardHat,
    summary: 'Project showcase websites, capability profiles, tender documentation portals, and lead capture.',
    points: ['Project Portfolio Galleries', 'Tender & Capability Profiles', 'Vendor Enquiry Forms'],
  },
  {
    name: 'Real Estate',
    icon: Building,
    summary: 'Interactive property search, floor-plan galleries, virtual tour embeds, and site-visit booking.',
    points: ['Property Filter Engines', 'Site-Visit Lead Capture', 'CRM Pipeline Sync'],
  },
  {
    name: 'Healthcare',
    icon: HeartPulse,
    summary: 'Clinic websites, doctor directories, online appointment scheduling, and patient portals.',
    points: ['Doctor & Slot Booking', 'Patient Portals', 'Automated Reminders'],
  },
  {
    name: 'Education',
    icon: GraduationCap,
    summary: 'Institutional websites, course catalogs, admissions enquiry funnels, and learning portals.',
    points: ['Course Discovery Pages', 'Admissions CRM', 'Student Dashboards'],
  },
  {
    name: 'E-commerce',
    icon: ShoppingCart,
    summary: 'Fast D2C & B2B online stores with smooth checkout, payment gateways, and order tracking.',
    points: ['Custom Checkout UX', 'Razorpay / Stripe Payments', 'Inventory Management'],
  },
  {
    name: 'Travel and Tourism',
    icon: Plane,
    summary: 'Destination showcases, custom itinerary request engines, and booking enquiry workflows.',
    points: ['Itinerary & Package Pages', 'Custom Trip Quote Forms', 'Multi-Currency Ready'],
  },
  {
    name: 'Hospitality',
    icon: Hotel,
    summary: 'Resort and hotel websites built to drive direct room bookings, dining, and event enquiries.',
    points: ['Direct Booking CTAs', 'Event & Banquet Quotes', 'Visual Room Galleries'],
  },
  {
    name: 'Startups',
    icon: Rocket,
    summary: 'Rapid MVP web applications, SaaS dashboards, and conversion-focused product launch sites.',
    points: ['MVP Web Applications', 'SaaS Landing Funnels', 'Scalable MERN Backends'],
  },
  {
    name: 'Corporate Businesses',
    icon: Briefcase,
    summary: 'Authoritative corporate portals, service hubs, investor pages, and internal web software.',
    points: ['Enterprise Web Portals', 'Role-Based Admin Tools', 'API & ERP Integrations'],
  },
];

export default function IndustriesPage() {
  const { openEnquiryModal } = useSite();

  return (
    <div>
      <SeoHead
        title="Industries We Serve | SAS Techs"
        description="SAS Techs builds industry-tailored websites and web applications for Manufacturing, Construction, Real Estate, Healthcare, Education, E-commerce, Travel, Hospitality, Startups, and Corporate Businesses."
      />

      <section className="bg-gradient-to-b from-[#EAF4FC] to-white py-14 sm:py-18">
        <div className="section-container text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#08A9D5] shadow-sm">
            Industry Solutions
          </span>
          <h1 className="mt-4 text-4xl font-extrabold text-[#203B60] sm:text-5xl">
            Industries We Serve
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-slate-600">
            We design digital experiences tailored to the specific buyer expectations, compliance needs, and lead workflows of your sector.
          </p>
        </div>
      </section>

      <section className="bg-[#F5F8FC]/60 py-14">
        <div className="section-container grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES_DATA.map((ind) => (
            <div
              key={ind.name}
              className="flex flex-col justify-between rounded-3xl border border-[#DCEAF7] bg-white p-7 shadow-card transition-all hover:-translate-y-1 hover:shadow-glass"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FC] text-[#08A9D5]">
                  <ind.icon className="h-6 w-6" />
                </div>
                <h2 className="mt-4 text-xl font-bold text-[#203B60]">{ind.name}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{ind.summary}</p>
                <ul className="mt-4 space-y-2">
                  {ind.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2 text-xs font-semibold text-[#203B60]">
                      <CheckCircle2 className="h-4 w-4 text-[#08A9D5]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() =>
                  openEnquiryModal({
                    formType: 'consultation',
                    title: `${ind.name} Digital Solution Consultation`,
                  })
                }
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-[#08A9D5] hover:underline"
              >
                Discuss {ind.name} Project
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

