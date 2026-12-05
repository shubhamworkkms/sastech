const crypto = require('crypto');
const Lead = require('../models/Lead');
const Service = require('../models/Service');
const Admin = require('../models/Admin');
const WebsiteSettings = require('../models/WebsiteSettings');
const generateLeadId = require('../utils/generateLeadId');
const { validateLeadPayload } = require('../utils/validators');
const {
  sendLeadAcknowledgementEmail,
  sendAdminLeadNotificationEmail,
} = require('../services/emailService');
const { logActivity, createNotification } = require('../services/activityService');

const ALLOWED_FORM_TYPES = ['quote', 'callback', 'consultation', 'contact', 'service_enquiry'];
const ALLOWED_STATUSES = ['New', 'Contacted', 'In Discussion', 'Follow-up', 'Converted', 'Rejected'];

function escapeCsvCell(value) {
  const str = String(value ?? '');
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

exports.createLead = async (req, res, next) => {
  try {
    // Honeypot anti-spam field check (if filled by bot, silently reject)
    if (req.body.websiteHoney && String(req.body.websiteHoney).trim() !== '') {
      return res.status(400).json({ success: false, message: 'Invalid form submission.' });
    }

    const validationErrors = validateLeadPayload(req.body);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        message: validationErrors[0],
        errors: validationErrors,
      });
    }

    const formType = ALLOWED_FORM_TYPES.includes(req.body.formType) ? req.body.formType : 'contact';
    const email = String(req.body.email).toLowerCase().trim();
    const mobile = String(req.body.mobile).trim();
    const serviceRequired = String(req.body.serviceRequired).trim();

    // Prevent accidental duplicate submissions within 5 minutes
    const fingerprint = crypto
      .createHash('sha256')
      .update(`${email}|${mobile.replace(/\D/g, '')}|${serviceRequired}|${formType}`)
      .digest('hex');

    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
    const recentDuplicate = await Lead.findOne({
      submissionFingerprint: fingerprint,
      createdAt: { $gte: fiveMinutesAgo },
    }).lean();

    if (recentDuplicate) {
      return res.status(409).json({
        success: false,
        message: `You recently submitted this enquiry (Reference ID: ${recentDuplicate.leadId}). Our team will reach out to you shortly.`,
        leadId: recentDuplicate.leadId,
      });
    }

    // Generate unique Lead ID
    let leadId = generateLeadId();
    while (await Lead.findOne({ leadId }).select('_id').lean()) {
      leadId = generateLeadId();
    }

    // Link optional Service reference
    const matchedService = await Service.findOne({
      $or: [{ title: serviceRequired }, { slug: serviceRequired }],
    })
      .select('_id title')
      .lean();

    const lead = await Lead.create({
      leadId,
      formType,
      fullName: String(req.body.fullName).trim(),
      email,
      mobile,
      companyName: String(req.body.companyName || '').trim(),
      serviceRequired: matchedService ? matchedService.title : serviceRequired,
      serviceRef: matchedService ? matchedService._id : null,
      projectBudget: String(req.body.projectBudget || 'Not specified').trim(),
      projectDescription: String(req.body.projectDescription || '').trim(),
      preferredDate: String(req.body.preferredDate || '').trim(),
      status: 'New',
      userRef: req.user ? req.user._id : null,
      sourcePage: String(req.body.sourcePage || '/').slice(0, 200),
      submissionFingerprint: fingerprint,
    });

    await createNotification({
      type: 'lead',
      title: `New ${formType.replace('_', ' ')} enquiry (${lead.leadId})`,
      message: `${lead.fullName} requested ${lead.serviceRequired}`,
      link: `/admin/leads?highlight=${lead._id}`,
      relatedId: lead._id,
    });

    await logActivity({
      actorType: req.user ? 'user' : 'visitor',
      actorId: req.user ? req.user._id : '',
      actorName: lead.fullName,
      action: 'LEAD_SUBMITTED',
      entityType: 'Lead',
      entityId: lead._id,
      details: `${lead.leadId} - ${lead.serviceRequired} (${formType})`,
      ipAddress: req.ip,
    });

    // Resolve admin notification email from active admin or website settings
    let adminNotifyEmail = process.env.ADMIN_NOTIFICATION_EMAIL;
    const [primaryAdmin, settings] = await Promise.all([
      Admin.findOne({ active: true }).sort({ createdAt: 1 }).select('notificationEmail email').lean(),
      WebsiteSettings.findOne({ key: 'primary' }).select('contact.email').lean(),
    ]);
    if (primaryAdmin && (primaryAdmin.notificationEmail || primaryAdmin.email)) {
      adminNotifyEmail = primaryAdmin.notificationEmail || primaryAdmin.email;
    } else if (settings?.contact?.email) {
      adminNotifyEmail = settings.contact.email;
    }

    const emailResults = { customerEmailSent: false, adminEmailSent: false };
    try {
      const [custRes, adminRes] = await Promise.all([
        sendLeadAcknowledgementEmail(lead),
        sendAdminLeadNotificationEmail(lead, adminNotifyEmail),
      ]);
      emailResults.customerEmailSent = Boolean(custRes?.sent);
      emailResults.adminEmailSent = Boolean(adminRes?.sent);
    } catch (emailErr) {
      console.error('Lead email dispatch warning:', emailErr.message);
    }

    res.status(201).json({
      success: true,
      message: `Thank you! Your enquiry has been received with Reference ID ${lead.leadId}.`,
      lead: {
        _id: lead._id,
        leadId: lead.leadId,
        formType: lead.formType,
        fullName: lead.fullName,
        serviceRequired: lead.serviceRequired,
        status: lead.status,
        createdAt: lead.createdAt,
      },
      emailResults,
    });
  } catch (err) {
    next(err);
  }
};

function buildLeadFilterQuery(query) {
  const filter = {};
  if (query.status && query.status !== 'All') {
    filter.status = query.status;
  }
  if (query.service && query.service !== 'All') {
    filter.serviceRequired = query.service;
  }
  if (query.formType && query.formType !== 'All') {
    filter.formType = query.formType;
  }
  if (query.startDate || query.endDate) {
    filter.createdAt = {};
    if (query.startDate) {
      filter.createdAt.$gte = new Date(query.startDate);
    }
    if (query.endDate) {
      const end = new Date(query.endDate);
      end.setHours(23, 59, 59, 999);
      filter.createdAt.$lte = end;
    }
  }
  if (query.q) {
    const regex = new RegExp(String(query.q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
    filter.$or = [
      { leadId: regex },
      { fullName: regex },
      { email: regex },
      { mobile: regex },
      { companyName: regex },
      { serviceRequired: regex },
    ];
  }
  return filter;
}

exports.getLeads = async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100);
    const filter = buildLeadFilterQuery(req.query);

    const [leads, total] = await Promise.all([
      Lead.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Lead.countDocuments(filter),
    ]);

    res.json({
      success: true,
      leads,
      pagination: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit) || 1,
      },
    });
  } catch (err) {
    next(err);
  }
};

exports.exportLeadsCsv = async (req, res, next) => {
  try {
    const filter = buildLeadFilterQuery(req.query);
    const leads = await Lead.find(filter).sort({ createdAt: -1 }).lean();

    const headers = [
      'Lead ID',
      'Form Type',
      'Full Name',
      'Email',
      'Mobile',
      'Company',
      'Service Required',
      'Project Budget',
      'Status',
      'Follow-up Date',
      'Description',
      'Submitted At',
    ];

    const rows = leads.map((l) =>
      [
        l.leadId,
        l.formType,
        l.fullName,
        l.email,
        l.mobile,
        l.companyName,
        l.serviceRequired,
        l.projectBudget,
        l.status,
        l.followUpDate ? new Date(l.followUpDate).toISOString().split('T')[0] : '',
        l.projectDescription,
        new Date(l.createdAt).toISOString(),
      ]
        .map(escapeCsvCell)
        .join(',')
    );

    const csv = [headers.join(','), ...rows].join('\r\n');

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'LEADS_EXPORTED_CSV',
      entityType: 'Lead',
      details: `Exported ${leads.length} leads to CSV`,
      ipAddress: req.ip,
    });

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="sas-techs-leads-${Date.now()}.csv"`);
    res.send(csv);
  } catch (err) {
    next(err);
  }
};

exports.getLeadById = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id).populate('serviceRef', 'title slug').lean();
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }
    res.json({ success: true, lead });
  } catch (err) {
    next(err);
  }
};

exports.updateLead = async (req, res, next) => {
  try {
    const lead = await Lead.findById(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }

    const previousStatus = lead.status;
    const updatableFields = [
      'fullName',
      'email',
      'mobile',
      'companyName',
      'serviceRequired',
      'projectBudget',
      'projectDescription',
      'preferredDate',
    ];

    for (const field of updatableFields) {
      if (req.body[field] !== undefined) {
        lead[field] = String(req.body[field]).trim();
      }
    }

    if (req.body.status !== undefined) {
      if (!ALLOWED_STATUSES.includes(req.body.status)) {
        return res.status(400).json({ success: false, message: 'Invalid lead status.' });
      }
      lead.status = req.body.status;
    }

    if (req.body.followUpDate !== undefined) {
      lead.followUpDate = req.body.followUpDate ? new Date(req.body.followUpDate) : null;
    }

    if (req.body.newNote && String(req.body.newNote).trim()) {
      lead.notes.push({
        text: String(req.body.newNote).trim(),
        addedBy: req.admin.name,
        createdAt: new Date(),
      });
    }

    await lead.save();

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: previousStatus !== lead.status ? 'LEAD_STATUS_UPDATED' : 'LEAD_UPDATED',
      entityType: 'Lead',
      entityId: lead._id,
      details:
        previousStatus !== lead.status
          ? `${lead.leadId} moved from ${previousStatus} to ${lead.status}`
          : `Updated lead ${lead.leadId}`,
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Lead updated successfully.', lead });
  } catch (err) {
    next(err);
  }
};

exports.deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'LEAD_DELETED',
      entityType: 'Lead',
      entityId: lead._id,
      details: `Deleted lead ${lead.leadId} (${lead.fullName})`,
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Lead deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
