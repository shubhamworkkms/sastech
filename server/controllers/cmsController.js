const Testimonial = require('../models/Testimonial');
const FAQ = require('../models/FAQ');
const WebsiteSettings = require('../models/WebsiteSettings');
const { logActivity } = require('../services/activityService');

async function getOrCreateSettings() {
  let settings = await WebsiteSettings.findOne({ key: 'primary' });
  if (!settings) {
    settings = await WebsiteSettings.create({ key: 'primary' });
  }
  return settings;
}

exports.getPublicBundle = async (req, res, next) => {
  try {
    const [settings, testimonials, faqs] = await Promise.all([
      getOrCreateSettings(),
      Testimonial.find({ published: true }).sort({ displayOrder: 1, createdAt: -1 }).lean(),
      FAQ.find({ published: true }).sort({ displayOrder: 1, createdAt: 1 }).lean(),
    ]);

    res.json({ success: true, settings, testimonials, faqs });
  } catch (err) {
    next(err);
  }
};

exports.getSettings = async (req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    res.json({ success: true, settings });
  } catch (err) {
    next(err);
  }
};

exports.updateSettings = async (req, res, next) => {
  try {
    const settings = await getOrCreateSettings();
    const sections = ['announcementBar', 'hero', 'about', 'contact', 'socialLinks', 'footer', 'seo'];

    for (const section of sections) {
      if (req.body[section] && typeof req.body[section] === 'object') {
        settings[section] = {
          ...(settings[section]?.toObject ? settings[section].toObject() : settings[section]),
          ...req.body[section],
        };
      }
    }

    await settings.save();

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'WEBSITE_SETTINGS_UPDATED',
      entityType: 'WebsiteSettings',
      entityId: settings._id,
      details: 'Updated website content & configuration',
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Website settings updated successfully.', settings });
  } catch (err) {
    next(err);
  }
};

// Testimonials CRUD
exports.getTestimonials = async (req, res, next) => {
  try {
    const filter = req.admin ? {} : { published: true };
    const testimonials = await Testimonial.find(filter).sort({ displayOrder: 1, createdAt: -1 }).lean();
    res.json({ success: true, testimonials });
  } catch (err) {
    next(err);
  }
};

exports.createTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.create(req.body);
    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'TESTIMONIAL_CREATED',
      entityType: 'Testimonial',
      entityId: testimonial._id,
      details: `Added testimonial from ${testimonial.clientName}`,
      ipAddress: req.ip,
    });
    res.status(201).json({ success: true, message: 'Testimonial created.', testimonial });
  } catch (err) {
    next(err);
  }
};

exports.updateTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    }
    res.json({ success: true, message: 'Testimonial updated.', testimonial });
  } catch (err) {
    next(err);
  }
};

exports.deleteTestimonial = async (req, res, next) => {
  try {
    const testimonial = await Testimonial.findByIdAndDelete(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ success: false, message: 'Testimonial not found.' });
    }
    res.json({ success: true, message: 'Testimonial deleted.' });
  } catch (err) {
    next(err);
  }
};

// FAQs CRUD
exports.getFaqs = async (req, res, next) => {
  try {
    const filter = req.admin ? {} : { published: true };
    const faqs = await FAQ.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();
    res.json({ success: true, faqs });
  } catch (err) {
    next(err);
  }
};

exports.createFaq = async (req, res, next) => {
  try {
    const faq = await FAQ.create(req.body);
    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'FAQ_CREATED',
      entityType: 'FAQ',
      entityId: faq._id,
      details: `Added FAQ "${faq.question}"`,
      ipAddress: req.ip,
    });
    res.status(201).json({ success: true, message: 'FAQ created.', faq });
  } catch (err) {
    next(err);
  }
};

exports.updateFaq = async (req, res, next) => {
  try {
    const faq = await FAQ.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!faq) {
      return res.status(404).json({ success: false, message: 'FAQ not found.' });
    }
    res.json({ success: true, message: 'FAQ updated.', faq });
  } catch (err) {
    next(err);
  }
};

exports.deleteFaq = async (req, res, next) => {
  try {
    const faq = await FAQ.findByIdAndDelete(req.params.id);
    if (!faq) {
      return res.status(404).json({ success: false, message: 'FAQ not found.' });
    }
    res.json({ success: true, message: 'FAQ deleted.' });
  } catch (err) {
    next(err);
  }
};
