import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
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
  ShieldCheck,
  Zap,
  Layers,
  Code2,
  Compass,
  PenTool,
  Cpu,
  Star,
  PhoneCall,
  CalendarCheck,
  Sparkles,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { resolveMediaUrl } from '../services/api';
import SeoHead from '../components/SeoHead';
import HeroIllustration3D from '../components/HeroIllustration3D';
import IconResolver from '../components/IconResolver';
import LeadEnquiryForm from '../components/LeadEnquiryForm';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Compass,
    title: 'Business-First Architecture',
    desc: 'Every website and application is planned around your sales funnel, lead capture, and customer conversion goals.',
  },
  {
    icon: Zap,
    title: 'Fast, SEO-Ready Engineering',
    desc: 'Semantic markup, clean URLs, compressed assets, and Core Web Vitals optimization built in from day one.',
  },
  {
    icon: ShieldCheck,
    title: 'Hardened Security Practices',
    desc: 'Input sanitization, rate limiting, role-based access, and secure authentication protect your data and users.',
  },
  {
    icon: Layers,
    title: 'Scalable Modern Tech Stack',
    desc: 'Modular React.js, MERN, Laravel, PHP, and custom WordPress builds designed to evolve as your business grows.',
  },
];

const PROCESS_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Discovery & Strategy',
    desc: 'Understand your goals, audience, user flows, and lead-generation requirements.',
  },
  {
    step: '02',
    icon: PenTool,
    title: 'UI/UX & Prototyping',
    desc: 'Craft responsive layouts, clear visual hierarchy, and frictionless enquiry journeys.',
  },
  {
    step: '03',
    icon: Code2,
    title: 'Full-Stack Development',
    desc: 'Build clean frontend interfaces, secure APIs, databases, and admin controls.',
  },
  {
    step: '04',
    icon: ShieldCheck,
    title: 'Testing, SEO & Launch',
    desc: 'Verify cross-device responsiveness, speed, security, and live deployment.',
  },
];

const INDUSTRIES = [
  { name: 'Manufacturing', icon: Factory },
  { name: 'Construction', icon: HardHat },
  { name: 'Real Estate', icon: Building },
  { name: 'Healthcare', icon: HeartPulse },
  { name: 'Education', icon: GraduationCap },
  { name: 'E-commerce', icon: ShoppingCart },
  { name: 'Travel and Tourism', icon: Plane },
  { name: 'Hospitality', icon: Hotel },
  { name: 'Startups', icon: Rocket },
  { name: 'Corporate Businesses', icon: Briefcase },
];

const TECHNOLOGIES = [
  { name: 'React.js', category: 'Frontend' },
  { name: 'Node.js', category: 'Runtime' },
  { name: 'Express.js', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'Tailwind CSS', category: 'Styling' },
  { name: 'JavaScript (ES6+)', category: 'Language' },
  { name: 'Laravel', category: 'PHP Framework' },
  { name: 'PHP 8+', category: 'Backend' },
  { name: 'WordPress', category: 'CMS' },
  { name: 'MySQL', category: 'Relational DB' },
  { name: 'REST APIs & OAuth', category: 'Integration' },
  { name: 'Cloud & SMTP', category: 'Infrastructure' },
];

export default function HomePage() {
  const { settings, services, projects, testimonials, faqs, openEnquiryModal } = useSite();
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const hero = settings?.hero || {};
  const about = settings?.about || {};
  const featuredServices = services.filter((s) => s.featured).slice(0, 6);
  const displayedServices = featuredServices.length > 0 ? featuredServices : services.slice(0, 6);
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 4);
  const displayedProjects = featuredProjects.length > 0 ? featuredProjects : projects.slice(0, 4);

  return (
    <div>
      <SeoHead
        title={settings?.seo?.siteTitle || 'SAS Techs | Web Development & Digital Solutions'}
        description={settings?.seo?.metaDescription}
      />

      {/* 3. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#EAF4FC] via-[#F5F8FC] to-white pb-16 pt-12 sm:pb-24 sm:pt-16">
        <div className="hero-grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="section-container relative z-10 grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-[#08A9D5]/25 bg-white/90 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#08A9D5] shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#FFB800]" />
              {hero.badge || 'Full-Stack Web Engineering & Digital Solutions'}
            </span>

            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.14] tracking-tight text-[#203B60] sm:text-5xl lg:text-[52px]">
              {hero.heading || 'Transform Your Ideas Into Powerful Digital Experiences.'}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {hero.description ||
                'We build modern websites, scalable web applications and innovative digital solutions that help businesses grow, attract customers and succeed online.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => openEnquiryModal({ formType: 'consultation' })}
                className="btn-cyan px-7 py-3.5 text-base"
              >
                {hero.primaryCtaText || 'Get a Free Consultation'}
                <ArrowRight className="h-4 w-4" />
              </button>

              <Link to={hero.secondaryCtaLink || '/services'} className="btn-outline px-7 py-3.5 text-base">
                {hero.secondaryCtaText || 'Explore Our Services'}
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#203B60]/80 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#08A9D5]" />
                Custom &amp; Scalable Code
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#08A9D5]" />
                Conversion-Driven UX
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-[#08A9D5]" />
                Dedicated Support
              </span>
            </div>
          </motion.div>

          <div className="lg:col-span-6">
            <HeroIllustration3D />
          </div>
        </div>
      </section>

      {/* 4. COMPANY INTRODUCTION */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="grid items-center gap-10 rounded-3xl border border-[#DCEAF7] bg-gradient-to-br from-[#F5F8FC] to-white p-8 shadow-card sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
                Who We Are
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
                {about.heading || 'Engineering Digital Growth for Modern Businesses'}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">{about.intro}</p>
              <p className="mt-3 text-base leading-relaxed text-slate-600">{about.story}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/about" className="btn-navy">
                  Learn About SAS Techs
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ formType: 'quote' })}
                  className="btn-outline"
                >
                  Request a Free Quote
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {(about.capabilities?.length > 0
                ? about.capabilities.slice(0, 4)
                : [
                    'Custom MERN Stack & Full-Stack Web Apps',
                    'Responsive Business & E-commerce Websites',
                    'Enterprise Laravel, PHP & WordPress Builds',
                    'Payment, CRM & Cloud API Integrations',
                  ]
              ).map((cap) => (
                <div
                  key={cap}
                  className="flex items-center gap-3 rounded-2xl border border-[#DCEAF7] bg-white p-4 shadow-sm"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#08A9D5]">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold text-[#203B60]">{cap}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES OVERVIEW (Light Blue Section) */}
      <section className="bg-[#EAF4FC]/70 py-16 sm:py-22">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
              What We Build
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
              Comprehensive Web Development Services
            </h2>
            <p className="mt-3 text-base text-slate-600">
              From high-converting corporate websites to custom MERN &amp; Laravel applications, we engineer solutions built to perform.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {displayedServices.map((service, idx) => (
              <motion.div
                key={service._id || service.slug}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-white bg-white/95 p-6 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-[#08A9D5]/40 hover:shadow-glass"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FC] text-[#08A9D5] transition-colors group-hover:bg-[#08A9D5] group-hover:text-white">
                      <IconResolver name={service.iconName} className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#F5F8FC] px-3 py-1 text-[11px] font-semibold text-[#203B60]/70">
                      {service.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#203B60] group-hover:text-[#08A9D5] transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#08A9D5] hover:underline"
                  >
                    Explore Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      openEnquiryModal({
                        formType: 'service_enquiry',
                        defaultService: service.title,
                        title: `Get a Quote for ${service.title}`,
                      })
                    }
                    className="rounded-lg bg-[#EAF4FC] px-3 py-1.5 text-xs font-bold text-[#203B60] transition hover:bg-[#08A9D5] hover:text-white"
                  >
                    Get Quote
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link to="/services" className="btn-navy px-8">
              Explore All {services.length || 14} Services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE SAS TECHS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
              The SAS Techs Advantage
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
              Why Choose SAS Techs?
            </h2>
            <p className="mt-3 text-base text-slate-600">
              We combine clean software engineering with practical conversion strategy so your website works as a true growth engine.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#DCEAF7] bg-[#F5F8FC]/60 p-6 transition hover:bg-white hover:shadow-glass"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#08A9D5] to-[#203B60] text-white shadow-sm">
                  <item.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-[#203B60]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. OUR DEVELOPMENT PROCESS */}
      <section className="bg-gradient-to-b from-[#F5F8FC] to-white py-16 sm:py-20">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
              How We Work
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
              Our Development Process
            </h2>
            <p className="mt-3 text-base text-slate-600">
              A structured, transparent workflow from initial idea to live launch and ongoing support.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-card"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-3xl font-extrabold text-[#08A9D5]/25">
                    {item.step}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF4FC] text-[#08A9D5]">
                    <item.icon className="h-5 w-5" />
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#203B60]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FEATURED PROJECTS */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
                Portfolio Showcase
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
                Featured Projects
              </h2>
              <p className="mt-2 max-w-xl text-base text-slate-600">
                Explore web platforms, e-commerce storefronts, and custom business portals engineered by our team.
              </p>
            </div>
            <Link to="/projects" className="btn-outline shrink-0">
              View All Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2">
            {displayedProjects.map((project) => (
              <div
                key={project._id || project.slug}
                className="group overflow-hidden rounded-3xl border border-[#DCEAF7] bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-glass"
              >
                <Link to={`/projects/${project.slug}`} className="block overflow-hidden bg-[#EAF4FC]">
                  <img
                    src={resolveMediaUrl(project.coverImage) || '/images/projects/healthcare-portal.svg'}
                    alt={project.title}
                    loading="lazy"
                    className="h-60 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EAF4FC] px-3 py-1 text-xs font-bold text-[#08A9D5]">
                      {project.category}
                    </span>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-[#08A9D5]"
                      >
                        Live Preview
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                  <Link to={`/projects/${project.slug}`}>
                    <h3 className="mt-3 text-xl font-bold text-[#203B60] group-hover:text-[#08A9D5] transition-colors">
                      {project.title}
                    </h3>
                  </Link>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {project.shortDescription}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {(project.technologies || []).slice(0, 5).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg bg-[#F5F8FC] px-2.5 py-1 text-xs font-medium text-[#203B60]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-[#08A9D5] hover:underline"
                    >
                      View Case Study
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        openEnquiryModal({
                          formType: 'quote',
                          defaultService: 'Web Application Development',
                          title: `Build Something Like ${project.title}`,
                        })
                      }
                      className="text-xs font-semibold text-[#203B60] hover:text-[#08A9D5]"
                    >
                      Request Similar Build
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. INDUSTRIES WE SERVE */}
      <section className="bg-[#EAF4FC]/60 py-16 sm:py-20">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
              Sector Expertise
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
              Industries We Serve
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Domain-aligned digital platforms designed around real operational and customer acquisition workflows.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {INDUSTRIES.map((ind) => (
              <Link
                key={ind.name}
                to="/industries"
                className="flex flex-col items-center rounded-2xl border border-white bg-white/95 p-5 text-center shadow-sm transition-all hover:-translate-y-1 hover:border-[#08A9D5]/40 hover:shadow-glass"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4FC] text-[#08A9D5]">
                  <ind.icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-bold text-[#203B60]">{ind.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. TECHNOLOGIES WE USE */}
      <section className="bg-white py-16 sm:py-20">
        <div className="section-container">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
              Modern Engineering Stack
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
              Technologies We Use
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Proven frameworks, databases, and cloud integrations chosen for long-term speed and maintainability.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {TECHNOLOGIES.map((tech) => (
              <div
                key={tech.name}
                className="rounded-2xl border border-[#DCEAF7] bg-[#F5F8FC] p-4 text-center transition hover:border-[#08A9D5] hover:bg-white hover:shadow-sm"
              >
                <Cpu className="mx-auto mb-2 h-5 w-5 text-[#08A9D5]" />
                <div className="text-sm font-bold text-[#203B60]">{tech.name}</div>
                <div className="mt-0.5 text-[11px] font-medium text-slate-500">{tech.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CLIENT TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="bg-[#F5F8FC] py-16 sm:py-20">
          <div className="section-container">
            <div className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
                Client Feedback
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
                Trusted by Growing Businesses
              </h2>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.slice(0, 6).map((t) => (
                <div
                  key={t._id}
                  className="flex flex-col justify-between rounded-2xl border border-[#DCEAF7] bg-white p-6 shadow-card"
                >
                  <div>
                    <div className="mb-3 flex items-center gap-1 text-[#FFB800]">
                      {Array.from({ length: t.rating || 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600">&ldquo;{t.quote}&rdquo;</p>
                  </div>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="text-sm font-bold text-[#203B60]">{t.clientName}</div>
                    <div className="text-xs text-slate-500">
                      {[t.role, t.company].filter(Boolean).join(' • ')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 12. FREQUENTLY ASKED QUESTIONS */}
      {faqs.length > 0 && (
        <section className="bg-white py-16 sm:py-20">
          <div className="section-container max-w-4xl">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
                Common Questions
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="mt-10 space-y-3">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div
                    key={faq._id}
                    className="overflow-hidden rounded-2xl border border-[#DCEAF7] bg-[#F5F8FC]/60 transition"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : index)}
                      className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                    >
                      <span className="text-base font-bold text-[#203B60]">{faq.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#08A9D5] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-[#DCEAF7] bg-white px-6 py-4 text-sm leading-relaxed text-slate-600">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 13. STRONG CTA SECTION */}
      <section className="py-12">
        <div className="section-container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#203B60] via-[#1B4B7A] to-[#08A9D5] p-8 text-white shadow-glass sm:p-12">
            <div className="grid items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#FFB800]">
                  Start Your Project
                </span>
                <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
                  Ready to Launch a Website That Converts Visitors Into Clients?
                </h2>
                <p className="mt-3 max-w-2xl text-base text-cyan-50/90">
                  Book a free consultation, request a quick callback, or ask for an itemized quote tailored to your business goals.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ formType: 'quote' })}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#FFB800] px-6 py-3.5 text-sm font-bold text-[#203B60] shadow-md transition hover:brightness-105"
                >
                  Get a Free Quote
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => openEnquiryModal({ formType: 'callback' })}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
                >
                  <PhoneCall className="h-4 w-4" />
                  Request Callback
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. EMBEDDED CONTACT / CONSULTATION FORM */}
      <section id="consultation" className="bg-gradient-to-b from-white to-[#EAF4FC]/60 py-16 sm:py-20">
        <div className="section-container">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-widest text-[#08A9D5]">
                Talk to Our Team
              </span>
              <h2 className="mt-2 text-3xl font-extrabold text-[#203B60] sm:text-4xl">
                Book Your Free Project Consultation
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Tell us what you are planning to build. Every enquiry receives a dedicated Reference ID and is reviewed directly by our engineering team.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-start gap-3 rounded-2xl border border-[#DCEAF7] bg-white p-4">
                  <CalendarCheck className="mt-0.5 h-5 w-5 text-[#08A9D5]" />
                  <div>
                    <div className="text-sm font-bold text-[#203B60]">Clear Scope &amp; Timeline</div>
                    <div className="text-xs text-slate-600">
                      Receive actionable architecture recommendations and milestone estimates.
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3 rounded-2xl border border-[#DCEAF7] bg-white p-4">
                  <ShieldCheck className="mt-0.5 h-5 w-5 text-[#08A9D5]" />
                  <div>
                    <div className="text-sm font-bold text-[#203B60]">No Obligation Proposal</div>
                    <div className="text-xs text-slate-600">
                      No compulsory login or upfront fees—just straightforward technical guidance.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#DCEAF7] bg-white p-6 shadow-glass sm:p-8 lg:col-span-7">
              <LeadEnquiryForm formType="consultation" submitLabel="Book Free Consultation" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

