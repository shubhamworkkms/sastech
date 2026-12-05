import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Eye,
  ShieldCheck,
  Target,
  Cpu,
  Layers,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import SeoHead from '../components/SeoHead';

export default function AboutPage() {
  const { settings, openEnquiryModal } = useSite();
  const about = settings?.about || {};

  return (
    <div>
      <SeoHead
        title="About Us | SAS Techs Web Development Agency"
        description="Learn about SAS Techs—our story, mission, vision, values, technical capabilities, and why businesses trust us with their digital platforms."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#EAF4FC] to-white py-16 sm:py-20">
        <div className="section-container text-center">
          <span className="inline-block rounded-full bg-white px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#08A9D5] shadow-sm">
            About SAS Techs
          </span>
          <h1 className="mx-auto mt-4 max-w-3xl text-4xl font-extrabold text-[#203B60] sm:text-5xl">
            {about.heading || 'Engineering Digital Growth for Modern Businesses'}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {about.intro}
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="bg-white py-14">
        <div className="section-container grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">Our Story</span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#203B60]">
              Built Around Practical Engineering &amp; Client Outcomes
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">{about.story}</p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Rather than shipping generic templates, we focus on clean full-stack architecture, thoughtful UX, reliable lead capture, and responsive communication throughout every engagement.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-6">
            <div className="rounded-3xl border border-[#DCEAF7] bg-[#EAF4FC]/70 p-6">
              <Target className="h-8 w-8 text-[#08A9D5]" />
              <h3 className="mt-3 text-xl font-bold text-[#203B60]">Our Mission</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{about.mission}</p>
            </div>
            <div className="rounded-3xl border border-[#DCEAF7] bg-[#F5F8FC] p-6">
              <Eye className="h-8 w-8 text-[#203B60]" />
              <h3 className="mt-3 text-xl font-bold text-[#203B60]">Our Vision</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{about.vision}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Values */}
      <section className="bg-[#F5F8FC] py-16">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">How We Operate</span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#203B60]">Our Core Values</h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {(about.values || []).map((val) => (
              <div key={val.title} className="rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-card">
                <Compass className="h-7 w-7 text-[#08A9D5]" />
                <h3 className="mt-3 text-lg font-bold text-[#203B60]">{val.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities & Why Businesses Trust Us */}
      <section className="bg-white py-16">
        <div className="section-container grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#DCEAF7] bg-white p-8 shadow-card">
            <div className="flex items-center gap-3">
              <Cpu className="h-7 w-7 text-[#08A9D5]" />
              <h2 className="text-2xl font-extrabold text-[#203B60]">
                Technologies &amp; Development Capabilities
              </h2>
            </div>
            <div className="mt-6 space-y-3">
              {(about.capabilities || []).map((cap) => (
                <div key={cap} className="flex items-center gap-3 rounded-xl bg-[#F5F8FC] px-4 py-3">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-[#08A9D5]" />
                  <span className="text-sm font-semibold text-[#203B60]">{cap}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#DCEAF7] bg-gradient-to-br from-[#203B60] to-[#173254] p-8 text-white shadow-glass">
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-7 w-7 text-[#FFB800]" />
              <h2 className="text-2xl font-extrabold text-white">Why Businesses Trust Us</h2>
            </div>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-cyan-50/90">
              <li className="flex items-start gap-3">
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#08A9D5]" />
                <span>
                  <strong className="text-white">Full Ownership &amp; Transparency:</strong> Clean code repositories, structured milestones, and clear technical documentation.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#08A9D5]" />
                <span>
                  <strong className="text-white">Security by Default:</strong> Validated APIs, parameterized database queries, HTTPS readiness, and rate limiting.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#08A9D5]" />
                <span>
                  <strong className="text-white">Conversion-Centered UX:</strong> Every page is structured to guide visitors seamlessly toward enquiries and consultations.
                </span>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openEnquiryModal({ formType: 'consultation' })}
                className="btn-cyan"
              >
                Speak With Our Team
                <ArrowRight className="h-4 w-4" />
              </button>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

