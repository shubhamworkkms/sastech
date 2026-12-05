import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, Loader2, Sparkles } from 'lucide-react';
import api, { resolveMediaUrl } from '../services/api';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';
import IconResolver from '../components/IconResolver';
import LeadEnquiryForm from '../components/LeadEnquiryForm';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { services, openEnquiryModal } = useSite();
  const [service, setService] = useState(() => services.find((s) => s.slug === slug) || null);
  const [loading, setLoading] = useState(!service);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setNotFound(false);
      try {
        const res = await api.get(`/services/${slug}`);
        if (active) setService(res.data.service);
      } catch {
        if (active) setNotFound(true);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#08A9D5]" />
      </div>
    );
  }

  if (notFound || !service) {
    return (
      <div className="section-container py-24 text-center">
        <h1 className="text-3xl font-extrabold text-[#203B60]">Service Not Found</h1>
        <p className="mt-2 text-slate-600">The requested service page could not be found.</p>
        <Link to="/services" className="btn-cyan mt-6">
          Browse All Services
        </Link>
      </div>
    );
  }

  return (
    <div>
      <SeoHead title={`${service.title} | SAS Techs`} description={service.shortDescription} />

      {/* Top Hero */}
      <section className="bg-gradient-to-b from-[#EAF4FC] to-white py-14 sm:py-18">
        <div className="section-container">
          <Link
            to="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#08A9D5] hover:underline"
          >
            <ArrowLeft className="h-4 w-4" />
            All Services
          </Link>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#08A9D5] shadow-sm">
                <IconResolver name={service.iconName} className="h-4 w-4" />
                <span>{service.category}</span>
              </div>
              <h1 className="mt-4 text-4xl font-extrabold text-[#203B60] sm:text-5xl">
                {service.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                {service.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    openEnquiryModal({
                      formType: 'service_enquiry',
                      defaultService: service.title,
                      title: `Get a Quote for ${service.title}`,
                    })
                  }
                  className="btn-cyan"
                >
                  Get a Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a href="#service-enquiry" className="btn-outline">
                  Request Proposal Below
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white bg-white p-3 shadow-glass">
                <img
                  src={resolveMediaUrl(service.imageUrl) || '/images/services/custom-web.svg'}
                  alt={service.title}
                  className="w-full rounded-2xl object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Benefits */}
      <section className="bg-white py-14">
        <div className="section-container grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#DCEAF7] bg-[#F5F8FC]/60 p-8">
            <div className="flex items-center gap-2.5">
              <Sparkles className="h-6 w-6 text-[#08A9D5]" />
              <h2 className="text-2xl font-extrabold text-[#203B60]">Key Features Included</h2>
            </div>
            <ul className="mt-6 space-y-3.5">
              {(service.features || []).map((feat) => (
                <li key={feat} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#08A9D5]" />
                  <span className="text-sm font-medium text-[#203B60]">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#DCEAF7] bg-[#EAF4FC]/60 p-8">
            <div className="flex items-center gap-2.5">
              <Layers className="h-6 w-6 text-[#203B60]" />
              <h2 className="text-2xl font-extrabold text-[#203B60]">Business Benefits</h2>
            </div>
            <ul className="mt-6 space-y-3.5">
              {(service.benefits || []).map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#203B60]" />
                  <span className="text-sm font-medium text-[#203B60]">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Development Approach */}
      {service.developmentApproach?.length > 0 && (
        <section className="bg-[#F5F8FC] py-14">
          <div className="section-container">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
                Execution Methodology
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-[#203B60]">
                Our Development Approach
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {service.developmentApproach.map((item) => (
                <div key={item.step} className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-sm">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#08A9D5] text-sm font-extrabold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#203B60]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Embedded Service Enquiry */}
      <section id="service-enquiry" className="bg-white py-16">
        <div className="section-container max-w-3xl">
          <div className="rounded-3xl border border-[#DCEAF7] bg-[#F5F8FC]/60 p-6 shadow-card sm:p-10">
            <div className="mb-6 text-center">
              <h2 className="text-2xl font-extrabold text-[#203B60] sm:text-3xl">
                Get a Quote for {service.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Tell us about your project requirements and receive a customized roadmap and estimate.
              </p>
            </div>
            <LeadEnquiryForm
              formType="service_enquiry"
              defaultService={service.title}
              submitLabel={`Request ${service.title} Quote`}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

