import React from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  MessageCircle,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  Facebook,
  Youtube,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';

export default function Footer() {
  const { settings, services, openEnquiryModal } = useSite();
  const contact = settings?.contact || {};
  const social = settings?.socialLinks || {};
  const footer = settings?.footer || {};

  const socialItems = [
    { key: 'linkedin', url: social.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { key: 'github', url: social.github, icon: Github, label: 'GitHub' },
    { key: 'twitter', url: social.twitter, icon: Twitter, label: 'Twitter' },
    { key: 'instagram', url: social.instagram, icon: Instagram, label: 'Instagram' },
    { key: 'facebook', url: social.facebook, icon: Facebook, label: 'Facebook' },
    { key: 'youtube', url: social.youtube, icon: Youtube, label: 'YouTube' },
  ].filter((item) => item.url);

  const whatsappUrl = contact.whatsappNumber
    ? `https://wa.me/${String(contact.whatsappNumber).replace(/\D/g, '')}?text=${encodeURIComponent(
        'Hello SAS Techs, I would like to discuss a web development project.'
      )}`
    : null;

  return (
    <footer className="border-t border-[#DCEAF7] bg-[#F5F8FC] text-[#203B60]">
      <div className="section-container py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#203B60] to-[#08A9D5] text-white">
                <span className="font-display text-lg font-extrabold">S</span>
              </div>
              <div>
                <span className="block font-display text-lg font-extrabold leading-none text-[#203B60]">
                  SAS <span className="text-[#08A9D5]">Techs</span>
                </span>
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                  https://sastechs.in
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">{footer.tagline}</p>

            {socialItems.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {socialItems.map((item) => (
                  <a
                    key={item.key}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCEAF7] bg-white text-[#203B60] transition hover:border-[#08A9D5] hover:text-[#08A9D5]"
                  >
                    <item.icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#203B60]">Company</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/about" className="hover:text-[#08A9D5]">
                  About SAS Techs
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-[#08A9D5]">
                  All Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#08A9D5]">
                  Our Portfolio
                </Link>
              </li>
              <li>
                <Link to="/industries" className="hover:text-[#08A9D5]">
                  Industries We Serve
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#08A9D5]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-[#08A9D5]">
                  Client Portal Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Core Services */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#203B60]">Core Services</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
              {(services.slice(0, 6) || []).map((service) => (
                <li key={service._id || service.slug}>
                  <Link to={`/services/${service.slug}`} className="hover:text-[#08A9D5]">
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-1 font-semibold text-[#08A9D5] hover:underline"
                >
                  View all 14 services
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#203B60]">Get in Touch</h4>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {contact.email && (
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#08A9D5]" />
                  <a href={`mailto:${contact.email}`} className="hover:text-[#08A9D5]">
                    {contact.email}
                  </a>
                </li>
              )}
              {contact.phone && (
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#08A9D5]" />
                  <a href={`tel:${contact.phone}`} className="hover:text-[#08A9D5]">
                    {contact.phone}
                  </a>
                </li>
              )}
              {contact.address && (
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#08A9D5]" />
                  <span>{contact.address}</span>
                </li>
              )}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => openEnquiryModal({ formType: 'consultation' })}
                className="btn-cyan px-4 py-2 text-xs"
              >
                Book Consultation
              </button>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#DCEAF7] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} {footer.copyrightText || 'SAS Techs. All rights reserved.'}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/contact" className="hover:text-[#08A9D5]">
              Request Proposal
            </Link>
            <Link to="/admin/login" className="hover:text-[#08A9D5]">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

