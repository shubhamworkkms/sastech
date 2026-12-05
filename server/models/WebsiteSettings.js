const mongoose = require('mongoose');

const valueItemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const websiteSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      unique: true,
      default: 'primary',
    },
    announcementBar: {
      enabled: { type: Boolean, default: true },
      text: {
        type: String,
        default: 'Planning a new website or custom web app? Book a free strategy consultation with SAS Techs.',
      },
      linkText: { type: String, default: 'Get a Free Quote' },
      linkUrl: { type: String, default: '/contact' },
    },
    hero: {
      badge: { type: String, default: 'Full-Stack Web Engineering & Digital Solutions' },
      heading: {
        type: String,
        default: 'Transform Your Ideas Into Powerful Digital Experiences.',
      },
      description: {
        type: String,
        default:
          'We build modern websites, scalable web applications and innovative digital solutions that help businesses grow, attract customers and succeed online.',
      },
      primaryCtaText: { type: String, default: 'Get a Free Consultation' },
      primaryCtaLink: { type: String, default: '#consultation' },
      secondaryCtaText: { type: String, default: 'Explore Our Services' },
      secondaryCtaLink: { type: String, default: '/services' },
    },
    about: {
      heading: { type: String, default: 'Engineering Digital Growth for Modern Businesses' },
      intro: {
        type: String,
        default:
          'SAS Techs is a dedicated web development and digital solutions agency focused on creating fast, secure, and conversion-driven web platforms.',
      },
      story: {
        type: String,
        default:
          'We partner with founders, growing enterprises, and established organizations to turn complex business requirements into reliable, intuitive web products. Every project starts with clear discovery, clean system architecture, and transparent communication.',
      },
      mission: {
        type: String,
        default:
          'To empower businesses with dependable, high-performing web applications and websites that generate measurable leads, streamline operations, and elevate brand trust.',
      },
      vision: {
        type: String,
        default:
          'To be a trusted long-term technology partner for ambitious organizations seeking thoughtful design, modern engineering, and sustained digital growth.',
      },
      values: {
        type: [valueItemSchema],
        default: [
          {
            title: 'Engineering Clarity',
            description: 'Clean, maintainable codebases built on proven architectures rather than brittle shortcuts.',
          },
          {
            title: 'Conversion Focus',
            description: 'Every layout, user flow, and call-to-action is crafted to guide visitors toward meaningful enquiries.',
          },
          {
            title: 'Transparent Delivery',
            description: 'Clear milestones, honest timelines, and direct collaboration from initial discovery to launch.',
          },
          {
            title: 'Security & Performance',
            description: 'Fast load times, SEO best practices, and hardened backend security baked into every deployment.',
          },
        ],
      },
      capabilities: {
        type: [String],
        default: [
          'Custom MERN Stack & Full-Stack Web Applications',
          'Responsive Business Websites & Landing Systems',
          'High-Converting E-commerce Storefronts',
          'Enterprise Laravel, PHP & WordPress Solutions',
          'Third-Party Payment, CRM & ERP API Integrations',
          'Ongoing Performance, Security & Maintenance',
        ],
      },
    },
    contact: {
      companyName: { type: String, default: 'SAS Techs' },
      websiteUrl: { type: String, default: 'https://sastechs.in' },
      email: { type: String, default: 'contact@sastechs.in' },
      phone: { type: String, default: '+91 98765 43210' },
      whatsappNumber: { type: String, default: '919876543210' },
      address: { type: String, default: 'Configure your verified office address in Admin Settings' },
      businessHours: { type: String, default: 'Mon - Sat: 9:30 AM - 6:30 PM IST' },
      googleMapsEmbedUrl: { type: String, default: '' },
    },
    socialLinks: {
      linkedin: { type: String, default: '' },
      github: { type: String, default: '' },
      twitter: { type: String, default: '' },
      instagram: { type: String, default: '' },
      facebook: { type: String, default: '' },
      youtube: { type: String, default: '' },
    },
    footer: {
      tagline: {
        type: String,
        default:
          'Custom websites, scalable web applications, and conversion-focused digital platforms built to help businesses grow.',
      },
      copyrightText: {
        type: String,
        default: 'SAS Techs. All rights reserved.',
      },
      quickNote: {
        type: String,
        default: 'Need a tailored proposal? Share your requirements and our engineering team will respond promptly.',
      },
    },
    seo: {
      siteTitle: { type: String, default: 'SAS Techs | Custom Web Development & Digital Solutions Agency' },
      metaDescription: {
        type: String,
        default:
          'SAS Techs builds modern websites, scalable MERN/React/Laravel web applications, e-commerce stores, and SEO-friendly digital platforms.',
      },
      keywords: {
        type: String,
        default:
          'web development agency, custom website development, MERN stack development, React.js development, Laravel development, SAS Techs',
      },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('WebsiteSettings', websiteSettingsSchema);
