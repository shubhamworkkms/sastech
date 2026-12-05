const Admin = require('../models/Admin');
const Service = require('../models/Service');
const Project = require('../models/Project');
const FAQ = require('../models/FAQ');
const Testimonial = require('../models/Testimonial');
const WebsiteSettings = require('../models/WebsiteSettings');

const INITIAL_SERVICES = [
  {
    title: 'Custom Website Development',
    slug: 'custom-website-development',
    category: 'Web Development',
    iconName: 'Code2',
    shortDescription: 'Tailor-made, high-performance websites engineered around your brand identity, user journeys, and business conversion goals.',
    description:
      'Off-the-shelf templates often slow down growth and limit differentiation. SAS Techs engineers custom websites from the ground up with clean semantic architecture, fast page loads, responsive layouts across every device, and conversion-focused enquiry flows.',
    imageUrl: '/images/services/custom-web.svg',
    features: [
      'Bespoke responsive UI/UX tailored to your brand',
      'Clean, modular frontend and backend architecture',
      'Conversion-optimized enquiry and quote forms',
      'Core Web Vitals speed and asset optimization',
      'Cross-browser and mobile-first compatibility',
      'Accessible semantic markup and structured data',
    ],
    benefits: [
      'Stronger brand credibility with enterprise-grade polish',
      'Higher visitor-to-lead conversion rates',
      'No bloated plugins or restrictive template locks',
      'Scalable foundation ready for future features',
    ],
    developmentApproach: [
      { step: 1, title: 'Discovery & Architecture', description: 'Map business objectives, target personas, sitemap, and lead capture touchpoints.' },
      { step: 2, title: 'UI/UX Prototyping', description: 'Design interactive wireframes and high-clarity visual layouts for review.' },
      { step: 3, title: 'Full-Stack Engineering', description: 'Build responsive frontend components, backend APIs, and CMS controls.' },
      { step: 4, title: 'QA, SEO & Launch', description: 'Run cross-device testing, security hardening, and production deployment.' },
    ],
    featured: true,
    published: true,
    displayOrder: 1,
  },
  {
    title: 'Business Website Development',
    slug: 'business-website-development',
    category: 'Web Development',
    iconName: 'Building2',
    shortDescription: 'Professional corporate and SME websites designed to build immediate trust, showcase capabilities, and generate qualified client leads.',
    description:
      'Your company website is your primary digital storefront and sales asset. We craft authoritative business websites that clearly articulate your services, industry expertise, and proof points while making it effortless for prospects to request a callback or proposal.',
    imageUrl: '/images/services/business-web.svg',
    features: [
      'Clear service showcase and industry landing pages',
      'Integrated callback, quote, and consultation forms',
      'WhatsApp, phone, and email quick-connect touchpoints',
      'Easy-to-update content management dashboard',
      'SSL security, fast hosting setup, and analytics tracking',
    ],
    benefits: [
      'Establishes instant trust with B2B and B2C buyers',
      'Captures structured enquiries 24/7 with automated alerts',
      'Simple content updates without developer dependency',
      'Search-ready structure for local and national visibility',
    ],
    developmentApproach: [
      { step: 1, title: 'Brand & Messaging Audit', description: 'Clarify your core value proposition and service hierarchy.' },
      { step: 2, title: 'Trust-Focused Design', description: 'Craft crisp layouts highlighting services, process, and contact CTAs.' },
      { step: 3, title: 'Lead System Integration', description: 'Connect forms to MongoDB, email notifications, and CRM workflows.' },
      { step: 4, title: 'Launch & Handover', description: 'Deploy with analytics, training, and ongoing support options.' },
    ],
    featured: true,
    published: true,
    displayOrder: 2,
  },
  {
    title: 'E-commerce Development',
    slug: 'ecommerce-development',
    category: 'E-commerce',
    iconName: 'ShoppingBag',
    shortDescription: 'Fast, secure online stores with intuitive product discovery, cart flows, payment gateway integration, and order management.',
    description:
      'We build conversion-ready e-commerce platforms engineered for smooth product browsing, friction-free checkout, inventory control, and secure payment processing. Whether launching a D2C brand or a B2B catalog portal, we focus on speed and reliability.',
    imageUrl: '/images/services/ecommerce.svg',
    features: [
      'Category, attribute, and keyword product filtering',
      'Secure payment gateway integration (Razorpay, Stripe, PayU)',
      'Real-time inventory, order tracking, and invoice generation',
      'Mobile-first checkout optimized to reduce cart abandonment',
      'Coupon codes, shipping rules, and tax calculation',
    ],
    benefits: [
      'Higher checkout completion across mobile and desktop',
      'Centralized order, customer, and catalog management',
      'Automated email notifications for orders and dispatch',
      'Built to handle traffic spikes reliably',
    ],
    developmentApproach: [
      { step: 1, title: 'Catalog & Checkout Planning', description: 'Define product variants, pricing rules, shipping, and payment flows.' },
      { step: 2, title: 'Storefront Experience', description: 'Design clean product cards, quick views, and streamlined cart UX.' },
      { step: 3, title: 'Payments & Backend Sync', description: 'Integrate payment gateways, webhooks, and admin order dashboards.' },
      { step: 4, title: 'Security & Load Testing', description: 'Verify transaction safety, edge cases, and live checkout flows.' },
    ],
    featured: true,
    published: true,
    displayOrder: 3,
  },
  {
    title: 'WordPress Development',
    slug: 'wordpress-development',
    category: 'CMS Solutions',
    iconName: 'LayoutTemplate',
    shortDescription: 'Custom WordPress themes, clean block architectures, and hardened WooCommerce sites without bloated third-party plugins.',
    description:
      'Our WordPress development focuses on clean custom themes, Gutenberg/ACF editing flexibility, hardened security, and fast caching—giving your marketing team complete publishing control without sacrificing speed or stability.',
    imageUrl: '/images/services/wordpress.svg',
    features: [
      'Custom lightweight theme development',
      'Intuitive content editing with custom fields and blocks',
      'WooCommerce customization and payment setup',
      'Security hardening, malware protection, and automated backups',
      'Page speed caching and image optimization',
    ],
    benefits: [
      'Empower non-technical teams to publish pages and blogs rapidly',
      'Clean plugin footprint reduces maintenance headaches',
      'SEO-friendly permalinks and schema markup out of the box',
      'Cost-effective content-driven growth',
    ],
    developmentApproach: [
      { step: 1, title: 'Content Modeling', description: 'Structure custom post types, taxonomies, and editorial workflows.' },
      { step: 2, title: 'Custom Theme Build', description: 'Develop responsive templates using clean PHP, CSS, and JS.' },
      { step: 3, title: 'Hardening & Speed', description: 'Configure caching, firewall rules, and minimal plugin stack.' },
      { step: 4, title: 'Editorial Training', description: 'Deliver documentation so your team manages content confidently.' },
    ],
    featured: false,
    published: true,
    displayOrder: 4,
  },
  {
    title: 'React.js Development',
    slug: 'reactjs-development',
    category: 'Frontend Engineering',
    iconName: 'Atom',
    shortDescription: 'Interactive, component-driven React.js interfaces and Single Page Applications with fluid animations and snappy state management.',
    description:
      'We craft modern React.js applications with modular component libraries, Tailwind CSS styling, accessible UI patterns, and seamless REST/GraphQL API integration—delivering app-like responsiveness in the browser.',
    imageUrl: '/images/services/react.svg',
    features: [
      'Modular, reusable React component architecture',
      'State management, client routing, and optimistic UI',
      'Interactive dashboards, data visualizations, and portals',
      'Smooth micro-interactions with Framer Motion',
      'Code splitting and lazy loading for fast initial paint',
    ],
    benefits: [
      'Instantaneous transitions and engaging user experiences',
      'Maintainable frontend codebase that scales with your product',
      'Consistent design system across every screen size',
      'Clean separation between UI and backend services',
    ],
    developmentApproach: [
      { step: 1, title: 'Component System Design', description: 'Establish typography, tokens, and reusable UI primitives.' },
      { step: 2, title: 'State & Routing Architecture', description: 'Structure predictable data fetching, caching, and navigation.' },
      { step: 3, title: 'API Integration & Polish', description: 'Wire real backend endpoints with loading, error, and empty states.' },
      { step: 4, title: 'Bundle Optimization', description: 'Audit bundle size, accessibility, and production build performance.' },
    ],
    featured: true,
    published: true,
    displayOrder: 5,
  },
  {
    title: 'PHP Development',
    slug: 'php-development',
    category: 'Backend Engineering',
    iconName: 'Server',
    shortDescription: 'Reliable, modern PHP backend systems, custom portals, and legacy application modernization with strict security practices.',
    description:
      'PHP powers a vast portion of the modern web. We build clean, object-oriented PHP 8+ applications and modernize legacy PHP codebases with prepared statements, structured APIs, and dependable MySQL/PostgreSQL data layers.',
    imageUrl: '/images/services/php.svg',
    features: [
      'Modern PHP 8+ object-oriented architecture',
      'Custom CRM, inventory, and business workflow portals',
      'Legacy PHP refactoring and security patching',
      'RESTful API development and third-party connectors',
      'Optimized MySQL/MariaDB database indexing and queries',
    ],
    benefits: [
      'Broad, cost-effective hosting compatibility',
      'Fast stabilization and upgrades for existing PHP systems',
      'Strong protection against SQL injection and XSS',
      'Predictable long-term maintainability',
    ],
    developmentApproach: [
      { step: 1, title: 'Code & Database Audit', description: 'Review existing architecture or map greenfield data models.' },
      { step: 2, title: 'Modular Backend Build', description: 'Implement clean controllers, validation, and secure DB layers.' },
      { step: 3, title: 'Integration & Testing', description: 'Verify API contracts, role permissions, and edge cases.' },
      { step: 4, title: 'Deployment & Monitoring', description: 'Configure PHP-FPM, caching, and error logging.' },
    ],
    featured: false,
    published: true,
    displayOrder: 6,
  },
  {
    title: 'Laravel Development',
    slug: 'laravel-development',
    category: 'Backend Engineering',
    iconName: 'Layers',
    shortDescription: 'Enterprise-grade Laravel web applications, SaaS backends, and multi-tenant APIs built with expressive, testable architecture.',
    description:
      'Laravel enables rapid yet disciplined engineering for complex business applications. We architect Laravel platforms featuring role-based access control, queued background jobs, automated testing, and clean REST APIs.',
    imageUrl: '/images/services/laravel.svg',
    features: [
      'Custom SaaS platforms and multi-role admin portals',
      'Eloquent ORM modeling, migrations, and query tuning',
      'Queue workers, scheduled jobs, and transactional emails',
      'Token and session authentication with Sanctum/JWT',
      'Automated feature and integration test suites',
    ],
    benefits: [
      'Rapid time-to-market without compromising code quality',
      'Built-in security protections (CSRF, hashing, validation)',
      'Handles heavy background processing gracefully',
      'Clear structure for multi-developer teams',
    ],
    developmentApproach: [
      { step: 1, title: 'Domain Modeling', description: 'Design database schemas, relationships, and user roles.' },
      { step: 2, title: 'Core Application Build', description: 'Develop services, policies, queues, and API endpoints.' },
      { step: 3, title: 'Dashboard & Frontend', description: 'Pair with Blade/Livewire or React/Vue SPA frontends.' },
      { step: 4, title: 'Automated QA & Deploy', description: 'Run test suites and configure zero-downtime deployment.' },
    ],
    featured: false,
    published: true,
    displayOrder: 7,
  },
  {
    title: 'MERN Stack Development',
    slug: 'mern-stack-development',
    category: 'Full-Stack Engineering',
    iconName: 'Database',
    shortDescription: 'End-to-end MongoDB, Express.js, React.js, and Node.js applications built for real-time speed and unified JavaScript scale.',
    description:
      'Our flagship MERN stack engineering combines MongoDB flexibility, Express.js APIs, React.js interfaces, and Node.js runtime efficiency to deliver modern SaaS products, customer portals, booking engines, and data-rich admin dashboards.',
    imageUrl: '/images/services/mern.svg',
    features: [
      'Unified JavaScript/TypeScript full-stack architecture',
      'Indexed MongoDB schemas and aggregation pipelines',
      'JWT & Google OAuth 2.0 authentication workflows',
      'Real-time dashboards, analytics charts, and file uploads',
      'Rate-limited, Helmet-hardened Express REST APIs',
    ],
    benefits: [
      'Seamless data flow from database to interactive UI',
      'High concurrency and non-blocking API performance',
      'Flexible document schemas for evolving business needs',
      'Cloud-native readiness across AWS, Render, Railway, or VPS',
    ],
    developmentApproach: [
      { step: 1, title: 'Data & API Blueprint', description: 'Design Mongoose models, indexes, auth boundaries, and REST routes.' },
      { step: 2, title: 'Backend Services', description: 'Build validated Express controllers, email/upload services, and security.' },
      { step: 3, title: 'React Frontend & Admin', description: 'Create responsive public experiences and full-featured admin panels.' },
      { step: 4, title: 'End-to-End Verification', description: 'Test API flows, auth guards, and production builds.' },
    ],
    featured: true,
    published: true,
    displayOrder: 8,
  },
  {
    title: 'Web Application Development',
    slug: 'web-application-development',
    category: 'Full-Stack Engineering',
    iconName: 'AppWindow',
    shortDescription: 'Custom browser-based software, client portals, booking systems, and operational dashboards tailored to your exact workflows.',
    description:
      'When spreadsheets and generic SaaS tools hit their limits, a custom web application streamlines your operations. We design and build secure, multi-user web software with role permissions, audit trails, reporting, and automated notifications.',
    imageUrl: '/images/services/webapp.svg',
    features: [
      'Role-based access control and multi-user workflows',
      'Interactive analytics, reporting, and CSV/PDF exports',
      'Custom lead, booking, inventory, or project pipelines',
      'Automated email, webhook, and in-app notifications',
      'Scalable cloud architecture and database backups',
    ],
    benefits: [
      'Eliminates manual data entry and disconnected tools',
      'Tailored 100% to how your team actually works',
      'Centralized audit logs and operational visibility',
      'Zero per-seat SaaS licensing fees as your team grows',
    ],
    developmentApproach: [
      { step: 1, title: 'Workflow Mapping', description: 'Shadow current processes and remove operational bottlenecks.' },
      { step: 2, title: 'Interactive Prototyping', description: 'Validate user flows and role dashboards before coding.' },
      { step: 3, title: 'Iterative Delivery', description: 'Ship functional modules in sprint milestones for early feedback.' },
      { step: 4, title: 'Rollout & Support', description: 'Onboard your team and monitor production performance.' },
    ],
    featured: true,
    published: true,
    displayOrder: 9,
  },
  {
    title: 'UI/UX Design',
    slug: 'ui-ux-design',
    category: 'Design & Strategy',
    iconName: 'Palette',
    shortDescription: 'Research-backed wireframes, design systems, and clean visual interfaces that make complex products effortless to use.',
    description:
      'Great software starts with clear thinking. Our UI/UX design service aligns visual craft with usability—reducing friction in user journeys, clarifying calls-to-action, and creating cohesive design systems developers can implement accurately.',
    imageUrl: '/images/services/uiux.svg',
    features: [
      'User journey mapping and information architecture',
      'Low-fidelity wireframes and clickable prototypes',
      'Modern responsive UI kits and component libraries',
      'Conversion-focused landing page and form layouts',
      'Accessibility contrast and typography hierarchy checks',
    ],
    benefits: [
      'Reduces rework during engineering through early validation',
      'Improves user engagement, retention, and form completion',
      'Creates a memorable, consistent brand impression',
      'Developer-ready specs and clean handoff',
    ],
    developmentApproach: [
      { step: 1, title: 'User & Competitor Research', description: 'Identify user friction points and clarity opportunities.' },
      { step: 2, title: 'Wireframing & Flows', description: 'Structure screens around core tasks and conversion goals.' },
      { step: 3, title: 'Visual Design System', description: 'Apply brand colors, typography, spacing, and micro-states.' },
      { step: 4, title: 'Design-to-Code Handoff', description: 'Collaborate directly with engineers for pixel-accurate build.' },
    ],
    featured: false,
    published: true,
    displayOrder: 10,
  },
  {
    title: 'Website Redesign',
    slug: 'website-redesign',
    category: 'Design & Strategy',
    iconName: 'RefreshCw',
    shortDescription: 'Modernize outdated websites with faster performance, mobile responsiveness, refreshed branding, and stronger lead conversion.',
    description:
      'An outdated or slow website quietly costs you enquiries every day. We transform legacy websites into fast, modern, mobile-ready platforms while carefully preserving existing search rankings through proper URL redirects and SEO continuity.',
    imageUrl: '/images/services/redesign.svg',
    features: [
      'Full UX, speed, and conversion audit of your current site',
      'Modern visual refresh aligned with your evolved brand',
      'Mobile-first responsive layout reconstruction',
      '301 redirect mapping to protect existing SEO rankings',
      'Upgraded lead capture forms and analytics tracking',
    ],
    benefits: [
      'Immediate lift in brand perception and user trust',
      'Significantly lower bounce rates on mobile devices',
      'Preserves hard-earned search engine equity',
      'Cleaner codebase that is far easier to maintain',
    ],
    developmentApproach: [
      { step: 1, title: 'Current Site Audit', description: 'Benchmark speed, SEO URLs, analytics, and conversion leaks.' },
      { step: 2, title: 'Redesign Strategy', description: 'Upgrade visual language, content clarity, and CTA placement.' },
      { step: 3, title: 'Rebuild & Content Migration', description: 'Develop new pages and migrate assets cleanly.' },
      { step: 4, title: 'SEO Redirects & Go-Live', description: 'Verify 301 redirects, sitemaps, and post-launch tracking.' },
    ],
    featured: false,
    published: true,
    displayOrder: 11,
  },
  {
    title: 'Website Maintenance',
    slug: 'website-maintenance',
    category: 'Support & Growth',
    iconName: 'ShieldCheck',
    shortDescription: 'Proactive security updates, uptime monitoring, scheduled backups, bug fixes, and continuous performance tuning.',
    description:
      'Launching your website is just the beginning. Our website maintenance plans keep your platform secure, patched, backed up, and fast—giving business owners peace of mind and rapid turnaround for content or feature updates.',
    imageUrl: '/images/services/maintenance.svg',
    features: [
      'Scheduled database and file backups with recovery testing',
      'Security patching, dependency updates, and malware scans',
      'Uptime monitoring and rapid incident response',
      'Speed optimization and broken-link audits',
      'Monthly content updates and minor UI enhancements',
    ],
    benefits: [
      'Prevents costly downtime and security breaches',
      'Keeps dependencies compatible as browsers and APIs evolve',
      'Dedicated technical team on standby when you need edits',
      'Predictable monthly support without hiring full-time staff',
    ],
    developmentApproach: [
      { step: 1, title: 'Baseline Health Check', description: 'Audit backups, SSL, dependencies, and server health.' },
      { step: 2, title: 'Monitoring Setup', description: 'Configure uptime alerts, error logging, and backup schedules.' },
      { step: 3, title: 'Routine Patching', description: 'Apply tested updates on staging before production rollout.' },
      { step: 4, title: 'Monthly Reporting', description: 'Share clear summaries of updates, uptime, and optimizations.' },
    ],
    featured: false,
    published: true,
    displayOrder: 12,
  },
  {
    title: 'SEO-Friendly Website Development',
    slug: 'seo-friendly-website-development',
    category: 'Support & Growth',
    iconName: 'SearchCheck',
    shortDescription: 'Clean technical SEO foundations—semantic HTML, fast Core Web Vitals, dynamic sitemaps, and structured metadata.',
    description:
      'Search visibility starts in the codebase. We engineer websites with clean URL structures, semantic heading hierarchies, Open Graph & schema metadata, compressed assets, and fast server responses so search engines crawl and index your pages effortlessly.',
    imageUrl: '/images/services/seo-web.svg',
    features: [
      'Semantic HTML5 structure and proper heading hierarchy',
      'Dynamic meta titles, descriptions, canonicals, and Open Graph tags',
      'XML sitemaps, robots.txt, and JSON-LD structured data',
      'Core Web Vitals tuning (LCP, CLS, INP optimization)',
      'Clean, descriptive URL slugs and internal linking',
    ],
    benefits: [
      'Stronger organic visibility for high-intent service keywords',
      'Faster page loads that satisfy both users and search crawlers',
      'Rich social sharing previews across LinkedIn, WhatsApp, and X',
      'Ready foundation for content marketing and paid campaigns',
    ],
    developmentApproach: [
      { step: 1, title: 'Technical SEO Blueprint', description: 'Plan URL taxonomy, keyword-aligned pages, and metadata fields.' },
      { step: 2, title: 'Semantic Implementation', description: 'Build accessible templates with schema and clean markup.' },
      { step: 3, title: 'Performance Tuning', description: 'Optimize images, fonts, caching, and bundle execution.' },
      { step: 4, title: 'Indexing Verification', description: 'Validate sitemaps, canonicals, and Lighthouse audits.' },
    ],
    featured: false,
    published: true,
    displayOrder: 13,
  },
  {
    title: 'API Integration',
    slug: 'api-integration',
    category: 'Backend Engineering',
    iconName: 'PlugZap',
    shortDescription: 'Seamless connections between your website and payment gateways, CRMs, ERPs, WhatsApp, SMS, and third-party cloud APIs.',
    description:
      'Modern digital businesses rely on connected tools. We design resilient REST and webhook integrations that synchronize leads, payments, shipping, inventory, and notifications reliably across your software ecosystem.',
    imageUrl: '/images/services/api-integration.svg',
    features: [
      'Payment gateways (Razorpay, Stripe, PayU, Cashfree)',
      'CRM & marketing automation sync (HubSpot, Zoho, Brevo)',
      'WhatsApp Business, SMS OTP, and transactional email APIs',
      'Shipping, logistics, and ERP inventory connectors',
      'Secure webhook verification, retries, and error logging',
    ],
    benefits: [
      'Eliminates manual copying of leads, orders, and invoices',
      'Real-time data consistency across business systems',
      'Resilient retry handling prevents lost transactions',
      'Clean internal API documentation for future extensions',
    ],
    developmentApproach: [
      { step: 1, title: 'API Contract Review', description: 'Inspect third-party docs, auth mechanisms, and rate limits.' },
      { step: 2, title: 'Middleware & Webhooks', description: 'Build secure connectors with signature verification and retries.' },
      { step: 3, title: 'Sandbox Verification', description: 'Test success, timeout, and failure payloads thoroughly.' },
      { step: 4, title: 'Production Monitoring', description: 'Log sync health and alert on integration anomalies.' },
    ],
    featured: false,
    published: true,
    displayOrder: 14,
  },
];

const INITIAL_PROJECTS = [
  {
    title: 'MedCare Patient Appointment & Clinic Portal',
    slug: 'medcare-patient-portal',
    category: 'Healthcare',
    shortDescription: 'Full-stack appointment scheduling, doctor directory, and digital prescription portal built for multi-specialty clinics.',
    description:
      'Engineered a responsive healthcare web application enabling patients to search specialists, book time-slotted consultations, receive automated email/SMS reminders, and access visit summaries through a secure portal while clinic staff manage schedules from a centralized dashboard.',
    technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'JWT'],
    coverImage: '/images/projects/healthcare-portal.svg',
    liveUrl: 'https://sastechs.in/projects/medcare-patient-portal',
    clientIndustry: 'Healthcare',
    deliverables: ['Patient Booking Web App', 'Doctor & Slot Admin Panel', 'Automated Email Reminders', 'Role-Based Access Control'],
    featured: true,
    published: true,
    displayOrder: 1,
  },
  {
    title: 'UrbanNest Real Estate Listing & Lead Engine',
    slug: 'urbannest-real-estate-platform',
    category: 'Real Estate',
    shortDescription: 'High-conversion property discovery platform with interactive map filters, floor-plan galleries, and instant site-visit booking.',
    description:
      'Built a fast, SEO-structured property showcase and lead generation system for residential and commercial developments. Features multi-criteria filtering by budget, location, and configuration, paired with an automated lead routing workflow for sales advisors.',
    technologies: ['React.js', 'Laravel', 'MySQL', 'Tailwind CSS', 'REST API'],
    coverImage: '/images/projects/realestate-platform.svg',
    liveUrl: 'https://sastechs.in/projects/urbannest-real-estate-platform',
    clientIndustry: 'Real Estate',
    deliverables: ['Property Search & Filter Engine', 'Floor Plan & Gallery Viewer', 'Site-Visit Lead Capture', 'Sales CRM Sync'],
    featured: true,
    published: true,
    displayOrder: 2,
  },
  {
    title: 'ArtisanKart D2C E-commerce Storefront',
    slug: 'artisankart-ecommerce-storefront',
    category: 'E-commerce',
    shortDescription: 'Custom D2C e-commerce platform with variant filtering, instant cart drawer, Razorpay checkout, and order tracking.',
    description:
      'Designed and developed a bespoke e-commerce storefront focused on mobile checkout speed and clean merchandising. Includes category filtering, promo rules, automated GST invoice generation, and an intuitive inventory & fulfillment dashboard.',
    technologies: ['MERN Stack', 'MongoDB', 'React.js', 'Node.js', 'Cloudinary', 'Payment API'],
    coverImage: '/images/projects/ecommerce-store.svg',
    liveUrl: 'https://sastechs.in/projects/artisankart-ecommerce-storefront',
    clientIndustry: 'E-commerce',
    deliverables: ['Custom D2C Storefront', 'Cart & Checkout Flow', 'Order & Inventory Dashboard', 'Transactional Notifications'],
    featured: true,
    published: true,
    displayOrder: 3,
  },
  {
    title: 'PrecisionFab Industrial B2B Catalog & RFQ Portal',
    slug: 'precisionfab-industrial-rfq-portal',
    category: 'Manufacturing',
    shortDescription: 'B2B product specification portal and Request-for-Quote (RFQ) workflow for precision engineering manufacturers.',
    description:
      'Replaced a static PDF brochure site with an interactive B2B catalog allowing procurement teams to filter industrial components by tolerance, material grade, and dimensions, then submit multi-item RFQs directly to the sales engineering team.',
    technologies: ['React.js', 'Express.js', 'MongoDB', 'Nodemailer', 'Tailwind CSS'],
    coverImage: '/images/projects/manufacturing-portal.svg',
    liveUrl: 'https://sastechs.in/projects/precisionfab-industrial-rfq-portal',
    clientIndustry: 'Manufacturing',
    deliverables: ['Technical Spec Catalog', 'Multi-Item RFQ Form', 'Lead Tracking Dashboard', 'SEO Product Pages'],
    featured: true,
    published: true,
    displayOrder: 4,
  },
  {
    title: 'EduPulse Learning & Admissions Management System',
    slug: 'edupulse-admissions-lms',
    category: 'Education',
    shortDescription: 'Course showcase, student enquiry funnel, and cohort management web application for training institutes.',
    description:
      'Created an engaging institutional web presence paired with a streamlined admissions enquiry pipeline, batch schedule manager, and student resource portal built for rapid mobile access.',
    technologies: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Recharts'],
    coverImage: '/images/projects/education-lms.svg',
    liveUrl: 'https://sastechs.in/projects/edupulse-admissions-lms',
    clientIndustry: 'Education',
    deliverables: ['Course Catalog & Landing Pages', 'Admissions Enquiry CRM', 'Analytics Dashboard', 'FAQ & Counseling Booking'],
    featured: false,
    published: true,
    displayOrder: 5,
  },
  {
    title: 'HorizonStay Boutique Hospitality & Booking Site',
    slug: 'horizonstay-hospitality-booking',
    category: 'Hospitality',
    shortDescription: 'Visual resort and corporate stay website with room availability enquiries, curated itineraries, and direct booking CTAs.',
    description:
      'Crafted an atmospheric yet fast-loading hospitality platform highlighting room categories, dining, and event venues, reducing third-party aggregator reliance through prominent direct-booking and group-event enquiry flows.',
    technologies: ['WordPress', 'PHP', 'Custom Theme', 'JavaScript', 'Technical SEO'],
    coverImage: '/images/projects/hospitality-site.svg',
    liveUrl: 'https://sastechs.in/projects/horizonstay-hospitality-booking',
    clientIndustry: 'Hospitality',
    deliverables: ['Custom Responsive Theme', 'Direct Room Enquiry Flow', 'Event & Banquet Quote Form', 'Speed & SEO Optimization'],
    featured: false,
    published: true,
    displayOrder: 6,
  },
];

const INITIAL_FAQS = [
  {
    question: 'How long does it take to design and launch a custom website?',
    answer:
      'A standard business website typically takes 2 to 4 weeks depending on page count and content readiness, while custom web applications, e-commerce stores, or complex API integrations generally take 4 to 10 weeks. We provide a clear milestone schedule before starting.',
    category: 'Timeline',
    published: true,
    displayOrder: 1,
  },
  {
    question: 'How much does a website or web application cost?',
    answer:
      'Pricing depends on scope, custom design complexity, backend workflows, and third-party integrations. Share your goals via our Get a Free Quote or Consultation form and we will send a transparent, itemized proposal with no hidden fees.',
    category: 'Pricing',
    published: true,
    displayOrder: 2,
  },
  {
    question: 'Which technologies do you recommend for my project?',
    answer:
      'We select the stack based on your goals: MERN Stack (MongoDB, Express, React, Node.js) for dynamic web apps and SaaS platforms, React.js for interactive frontends, Laravel or PHP for structured enterprise backends, and custom WordPress for content-heavy marketing sites.',
    category: 'Technology',
    published: true,
    displayOrder: 3,
  },
  {
    question: 'Will my website be mobile-friendly and SEO-ready?',
    answer:
      'Yes. Every website we build is responsive across mobile, tablet, and desktop screens, and follows technical SEO best practices including clean URLs, semantic headings, fast loading speeds, meta tags, and sitemap readiness.',
    category: 'SEO & Performance',
    published: true,
    displayOrder: 4,
  },
  {
    question: 'Can you redesign my existing website without losing Google rankings?',
    answer:
      'Yes. During a website redesign we audit your existing indexed URLs, preserve high-performing content structure, implement clean 301 redirects for any changed paths, and improve page speed and mobile usability.',
    category: 'Redesign',
    published: true,
    displayOrder: 5,
  },
  {
    question: 'Do you provide maintenance and technical support after launch?',
    answer:
      'Yes. We offer ongoing website maintenance covering security updates, scheduled backups, uptime monitoring, bug fixes, and feature enhancements so your digital platform stays reliable as your business grows.',
    category: 'Support',
    published: true,
    displayOrder: 6,
  },
];

const INITIAL_TESTIMONIALS = [
  {
    clientName: 'Rajesh Sharma',
    role: 'Managing Director',
    company: 'Apex Industrial Components',
    industry: 'Manufacturing',
    quote:
      'SAS Techs transformed our outdated product catalog into a fast, structured B2B portal. Our sales team now receives clear, qualified RFQ enquiries directly in our inbox every week.',
    rating: 5,
    projectTitle: 'Industrial B2B Catalog & RFQ Portal',
    featured: true,
    published: true,
    displayOrder: 1,
  },
  {
    clientName: 'Dr. Ananya Nair',
    role: 'Operations Lead',
    company: 'CarePoint Multi-Specialty Clinic',
    industry: 'Healthcare',
    quote:
      'From initial discovery to launch, the engineering team was responsive and methodical. Patients can book appointments effortlessly from their phones, and our front-desk coordination is far smoother.',
    rating: 5,
    projectTitle: 'Patient Appointment & Clinic Portal',
    featured: true,
    published: true,
    displayOrder: 2,
  },
  {
    clientName: 'Vikram Mehta',
    role: 'Founder',
    company: 'CraftLane Retail',
    industry: 'E-commerce',
    quote:
      'We needed a custom e-commerce platform without bloated plugins slowing down checkout. SAS Techs delivered a clean, fast storefront with seamless payment integration and reliable support.',
    rating: 5,
    projectTitle: 'D2C E-commerce Storefront',
    featured: true,
    published: true,
    displayOrder: 3,
  },
];

async function seedDatabase({
  adminName = process.env.ADMIN_NAME || 'SAS Techs Administrator',
  adminEmail = process.env.ADMIN_EMAIL || 'admin@sastechs.in',
  adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMe@StrongPassword2026!',
  forceResetAdmin = false,
} = {}) {
  const summary = {
    adminCreated: false,
    settingsCreated: false,
    servicesInserted: 0,
    projectsInserted: 0,
    faqsInserted: 0,
    testimonialsInserted: 0,
  };

  // 1. Seed initial Admin if none exists
  const existingAdminCount = await Admin.countDocuments();
  if (existingAdminCount === 0 || forceResetAdmin) {
    const passwordHash = await Admin.hashPassword(adminPassword);
    const existingByEmail = await Admin.findOne({ email: adminEmail.toLowerCase() });
    if (!existingByEmail) {
      await Admin.create({
        name: adminName,
        email: adminEmail.toLowerCase(),
        passwordHash,
        role: 'superadmin',
        notificationEmail: process.env.ADMIN_NOTIFICATION_EMAIL || adminEmail.toLowerCase(),
        active: true,
      });
      summary.adminCreated = true;
    } else if (forceResetAdmin) {
      existingByEmail.passwordHash = passwordHash;
      existingByEmail.name = adminName;
      await existingByEmail.save();
    }
  }

  // 2. Seed WebsiteSettings singleton
  const existingSettings = await WebsiteSettings.findOne({ key: 'primary' });
  if (!existingSettings) {
    await WebsiteSettings.create({ key: 'primary' });
    summary.settingsCreated = true;
  }

  // 3. Seed 14 Services if empty
  const serviceCount = await Service.countDocuments();
  if (serviceCount === 0) {
    await Service.insertMany(INITIAL_SERVICES);
    summary.servicesInserted = INITIAL_SERVICES.length;
  }

  // 4. Seed Projects if empty
  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    await Project.insertMany(INITIAL_PROJECTS);
    summary.projectsInserted = INITIAL_PROJECTS.length;
  }

  // 5. Seed FAQs if empty
  const faqCount = await FAQ.countDocuments();
  if (faqCount === 0) {
    await FAQ.insertMany(INITIAL_FAQS);
    summary.faqsInserted = INITIAL_FAQS.length;
  }

  // 6. Seed Testimonials if empty
  const testimonialCount = await Testimonial.countDocuments();
  if (testimonialCount === 0) {
    await Testimonial.insertMany(INITIAL_TESTIMONIALS);
    summary.testimonialsInserted = INITIAL_TESTIMONIALS.length;
  }

  return summary;
}

module.exports = {
  seedDatabase,
  INITIAL_SERVICES,
  INITIAL_PROJECTS,
  INITIAL_FAQS,
  INITIAL_TESTIMONIALS,
};
