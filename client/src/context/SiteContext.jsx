import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../services/api';

const SiteContext = createContext(null);

const DEFAULT_SETTINGS = {
  announcementBar: {
    enabled: true,
    text: 'Planning a new website or custom web app? Book a free strategy consultation with SAS Techs.',
    linkText: 'Get a Free Quote',
    linkUrl: '/contact',
  },
  hero: {
    badge: 'Full-Stack Web Engineering & Digital Solutions',
    heading: 'Transform Your Ideas Into Powerful Digital Experiences.',
    description:
      'We build modern websites, scalable web applications and innovative digital solutions that help businesses grow, attract customers and succeed online.',
    primaryCtaText: 'Get a Free Consultation',
    primaryCtaLink: '#consultation',
    secondaryCtaText: 'Explore Our Services',
    secondaryCtaLink: '/services',
  },
  about: {
    heading: 'Engineering Digital Growth for Modern Businesses',
    intro:
      'SAS Techs is a dedicated web development and digital solutions agency focused on creating fast, secure, and conversion-driven web platforms.',
    story:
      'We partner with founders, growing enterprises, and established organizations to turn complex business requirements into reliable, intuitive web products.',
    mission:
      'To empower businesses with dependable, high-performing web applications and websites that generate measurable leads and elevate brand trust.',
    vision:
      'To be a trusted long-term technology partner for ambitious organizations seeking thoughtful design and modern engineering.',
    values: [],
    capabilities: [],
  },
  contact: {
    companyName: 'SAS Techs',
    websiteUrl: 'https://sastechs.in',
    email: 'contact@sastechs.in',
    phone: '+91 98765 43210',
    whatsappNumber: '919876543210',
    address: 'Configure your verified office address in Admin Settings',
    businessHours: 'Mon - Sat: 9:30 AM - 6:30 PM IST',
    googleMapsEmbedUrl: '',
  },
  socialLinks: {},
  footer: {
    tagline:
      'Custom websites, scalable web applications, and conversion-focused digital platforms built to help businesses grow.',
    copyrightText: 'SAS Techs. All rights reserved.',
    quickNote: 'Need a tailored proposal? Share your requirements and our engineering team will respond promptly.',
  },
  seo: {
    siteTitle: 'SAS Techs | Web Development & Digital Solutions Agency',
    metaDescription:
      'SAS Techs builds modern websites, scalable web applications, and custom digital solutions that help businesses grow.',
  },
};

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [enquiryModal, setEnquiryModal] = useState({
    open: false,
    formType: 'quote',
    defaultService: '',
    title: '',
  });

  const fetchSiteData = useCallback(async () => {
    try {
      const [cmsRes, servRes, projRes] = await Promise.all([
        api.get('/cms/public'),
        api.get('/services'),
        api.get('/projects'),
      ]);

      if (cmsRes.data?.settings) setSettings(cmsRes.data.settings);
      if (cmsRes.data?.testimonials) setTestimonials(cmsRes.data.testimonials);
      if (cmsRes.data?.faqs) setFaqs(cmsRes.data.faqs);
      if (servRes.data?.services) setServices(servRes.data.services);
      if (projRes.data?.projects) setProjects(projRes.data.projects);
    } catch {
      // Fallback gracefully if API temporarily unreachable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSiteData();
  }, [fetchSiteData]);

  const openEnquiryModal = useCallback(({ formType = 'quote', defaultService = '', title = '' } = {}) => {
    setEnquiryModal({ open: true, formType, defaultService, title });
  }, []);

  const closeEnquiryModal = useCallback(() => {
    setEnquiryModal((prev) => ({ ...prev, open: false }));
  }, []);

  return (
    <SiteContext.Provider
      value={{
        settings,
        services,
        projects,
        testimonials,
        faqs,
        loading,
        refreshSiteData: fetchSiteData,
        enquiryModal,
        openEnquiryModal,
        closeEnquiryModal,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}

