const mongoose = require('mongoose');
const Service = require('../models/Service');
const { generateUniqueSlug } = require('../utils/slugify');
const { persistUploadedImage, deleteStoredImage } = require('../services/uploadService');
const { logActivity } = require('../services/activityService');

function parseStringArray(val) {
  if (Array.isArray(val)) {
    return val.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.map((i) => String(i).trim()).filter(Boolean);
      } catch {
        // Fallback
      }
    }
    return trimmed
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function parseApproachArray(val) {
  if (Array.isArray(val)) return val;
  if (typeof val === 'string' && val.trim().startsWith('[')) {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) {
        return parsed
          .filter((s) => s && s.title && s.description)
          .map((s, idx) => ({
            step: Number(s.step) || idx + 1,
            title: String(s.title).trim(),
            description: String(s.description).trim(),
          }));
      }
    } catch {
      return [];
    }
  }
  return [];
}

exports.getServices = async (req, res, next) => {
  try {
    const filter = { published: true };
    if (req.query.category && req.query.category !== 'All') {
      filter.category = req.query.category;
    }
    if (req.query.featured === 'true') {
      filter.featured = true;
    }
    if (req.query.q) {
      const regex = new RegExp(String(req.query.q).trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ title: regex }, { shortDescription: regex }, { category: regex }];
    }

    const services = await Service.find(filter).sort({ displayOrder: 1, createdAt: 1 }).lean();
    const categories = await Service.distinct('category', { published: true });
    res.json({ success: true, services, categories });
  } catch (err) {
    next(err);
  }
};

exports.getAdminServices = async (req, res, next) => {
  try {
    const services = await Service.find().sort({ displayOrder: 1, createdAt: 1 }).lean();
    res.json({ success: true, services });
  } catch (err) {
    next(err);
  }
};

exports.getServiceBySlugOrId = async (req, res, next) => {
  try {
    const param = req.params.slugOrId;
    const query = mongoose.isValidObjectId(param)
      ? { $or: [{ _id: param }, { slug: param }] }
      : { slug: param };

    const service = await Service.findOne(query).lean();
    if (!service || (!service.published && !req.admin)) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }
    res.json({ success: true, service });
  } catch (err) {
    next(err);
  }
};

exports.createService = async (req, res, next) => {
  try {
    const { title, category, iconName, shortDescription, description, featured, published, displayOrder } = req.body;
    if (!title || !shortDescription || !description) {
      return res.status(400).json({
        success: false,
        message: 'Service title, short description, and detailed description are required.',
      });
    }

    const slug = await generateUniqueSlug(Service, req.body.slug || title);

    let imageUrl = req.body.imageUrl ? String(req.body.imageUrl).trim() : '';
    let imagePublicId = '';
    if (req.file) {
      const uploaded = await persistUploadedImage(req.file, 'sastechs/services');
      imageUrl = uploaded.url;
      imagePublicId = uploaded.publicId;
    }

    const service = await Service.create({
      title: String(title).trim(),
      slug,
      category: String(category || 'Web Development').trim(),
      iconName: String(iconName || 'Code2').trim(),
      shortDescription: String(shortDescription).trim(),
      description: String(description).trim(),
      imageUrl,
      imagePublicId,
      features: parseStringArray(req.body.features),
      benefits: parseStringArray(req.body.benefits),
      developmentApproach: parseApproachArray(req.body.developmentApproach),
      featured: featured === true || featured === 'true',
      published: published === undefined ? true : published === true || published === 'true',
      displayOrder: Number(displayOrder) || 0,
    });

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'SERVICE_CREATED',
      entityType: 'Service',
      entityId: service._id,
      details: `Created service "${service.title}"`,
      ipAddress: req.ip,
    });

    res.status(201).json({ success: true, message: 'Service created successfully.', service });
  } catch (err) {
    next(err);
  }
};

exports.updateService = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }

    const fields = ['title', 'category', 'iconName', 'shortDescription', 'description'];
    for (const field of fields) {
      if (req.body[field] !== undefined) {
        service[field] = String(req.body[field]).trim();
      }
    }

    if (req.body.slug && req.body.slug !== service.slug) {
      service.slug = await generateUniqueSlug(Service, req.body.slug, service._id);
    }
    if (req.body.features !== undefined) {
      service.features = parseStringArray(req.body.features);
    }
    if (req.body.benefits !== undefined) {
      service.benefits = parseStringArray(req.body.benefits);
    }
    if (req.body.developmentApproach !== undefined) {
      service.developmentApproach = parseApproachArray(req.body.developmentApproach);
    }
    if (req.body.featured !== undefined) {
      service.featured = req.body.featured === true || req.body.featured === 'true';
    }
    if (req.body.published !== undefined) {
      service.published = req.body.published === true || req.body.published === 'true';
    }
    if (req.body.displayOrder !== undefined) {
      service.displayOrder = Number(req.body.displayOrder) || 0;
    }
    if (req.body.imageUrl !== undefined && !req.file) {
      service.imageUrl = String(req.body.imageUrl).trim();
    }

    if (req.file) {
      if (service.imagePublicId) {
        await deleteStoredImage(service.imagePublicId);
      }
      const uploaded = await persistUploadedImage(req.file, 'sastechs/services');
      service.imageUrl = uploaded.url;
      service.imagePublicId = uploaded.publicId;
    }

    await service.save();

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'SERVICE_UPDATED',
      entityType: 'Service',
      entityId: service._id,
      details: `Updated service "${service.title}"`,
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Service updated successfully.', service });
  } catch (err) {
    next(err);
  }
};

exports.deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: 'Service not found.' });
    }

    if (service.imagePublicId) {
      await deleteStoredImage(service.imagePublicId);
    }

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'SERVICE_DELETED',
      entityType: 'Service',
      entityId: service._id,
      details: `Deleted service "${service.title}"`,
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Service deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
