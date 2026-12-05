const mongoose = require('mongoose');
const Project = require('../models/Project');
const { generateUniqueSlug } = require('../utils/slugify');
const { persistUploadedImage, deleteStoredImage } = require('../services/uploadService');
const { logActivity } = require('../services/activityService');

function parseListField(val) {
  if (Array.isArray(val)) {
    return val.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof val === 'string') {
    const trimmed = val.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item).trim()).filter(Boolean);
        }
      } catch {
        // Fallback to comma split
      }
    }
    return trimmed
      .split(',')
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

exports.getProjects = async (req, res, next) => {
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
      filter.$or = [{ title: regex }, { shortDescription: regex }, { category: regex }, { technologies: regex }];
    }

    const projects = await Project.find(filter)
      .sort({ featured: -1, displayOrder: 1, createdAt: -1 })
      .lean();

    const categories = await Project.distinct('category', { published: true });

    res.json({ success: true, projects, categories });
  } catch (err) {
    next(err);
  }
};

exports.getAdminProjects = async (req, res, next) => {
  try {
    const projects = await Project.find().sort({ displayOrder: 1, createdAt: -1 }).lean();
    res.json({ success: true, projects });
  } catch (err) {
    next(err);
  }
};

exports.getProjectBySlugOrId = async (req, res, next) => {
  try {
    const param = req.params.slugOrId;
    const query = mongoose.isValidObjectId(param)
      ? { $or: [{ _id: param }, { slug: param }] }
      : { slug: param };

    const project = await Project.findOne(query).lean();
    if (!project || (!project.published && !req.admin)) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }
    res.json({ success: true, project });
  } catch (err) {
    next(err);
  }
};

exports.createProject = async (req, res, next) => {
  try {
    const { title, category, shortDescription, description, liveUrl, clientIndustry, featured, published, displayOrder } =
      req.body;

    if (!title || !category || !shortDescription || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title, category, short description, and full description are required.',
      });
    }

    const slug = await generateUniqueSlug(Project, req.body.slug || title);

    let coverImage = req.body.coverImageUrl ? String(req.body.coverImageUrl).trim() : '';
    let coverImagePublicId = '';
    const images = [];

    const coverFile = req.files?.coverImage?.[0];
    if (coverFile) {
      const uploaded = await persistUploadedImage(coverFile, 'sastechs/projects');
      coverImage = uploaded.url;
      coverImagePublicId = uploaded.publicId;
    }

    const galleryFiles = req.files?.galleryImages || [];
    for (const file of galleryFiles) {
      const uploaded = await persistUploadedImage(file, 'sastechs/projects');
      images.push({ url: uploaded.url, publicId: uploaded.publicId });
    }

    if (!coverImage && images.length > 0) {
      coverImage = images[0].url;
    }

    const project = await Project.create({
      title: String(title).trim(),
      slug,
      category: String(category).trim(),
      shortDescription: String(shortDescription).trim(),
      description: String(description).trim(),
      technologies: parseListField(req.body.technologies),
      deliverables: parseListField(req.body.deliverables),
      coverImage,
      coverImagePublicId,
      images,
      liveUrl: String(liveUrl || '').trim(),
      clientIndustry: String(clientIndustry || category).trim(),
      featured: featured === true || featured === 'true',
      published: published === undefined ? true : published === true || published === 'true',
      displayOrder: Number(displayOrder) || 0,
      createdBy: req.admin._id,
    });

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'PROJECT_CREATED',
      entityType: 'Project',
      entityId: project._id,
      details: `Created project "${project.title}"`,
      ipAddress: req.ip,
    });

    res.status(201).json({ success: true, message: 'Project created successfully.', project });
  } catch (err) {
    next(err);
  }
};

exports.updateProject = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    const fields = ['title', 'category', 'shortDescription', 'description', 'liveUrl', 'clientIndustry'];
    for (const field of fields) {
      if (req.body[field] !== undefined) {
        project[field] = String(req.body[field]).trim();
      }
    }

    if (req.body.slug && req.body.slug !== project.slug) {
      project.slug = await generateUniqueSlug(Project, req.body.slug, project._id);
    }
    if (req.body.technologies !== undefined) {
      project.technologies = parseListField(req.body.technologies);
    }
    if (req.body.deliverables !== undefined) {
      project.deliverables = parseListField(req.body.deliverables);
    }
    if (req.body.featured !== undefined) {
      project.featured = req.body.featured === true || req.body.featured === 'true';
    }
    if (req.body.published !== undefined) {
      project.published = req.body.published === true || req.body.published === 'true';
    }
    if (req.body.displayOrder !== undefined) {
      project.displayOrder = Number(req.body.displayOrder) || 0;
    }

    if (req.body.coverImageUrl !== undefined && !req.files?.coverImage?.[0]) {
      project.coverImage = String(req.body.coverImageUrl).trim();
    }

    const coverFile = req.files?.coverImage?.[0];
    if (coverFile) {
      if (project.coverImagePublicId) {
        await deleteStoredImage(project.coverImagePublicId);
      }
      const uploaded = await persistUploadedImage(coverFile, 'sastechs/projects');
      project.coverImage = uploaded.url;
      project.coverImagePublicId = uploaded.publicId;
    }

    if (req.body.removeGalleryIds) {
      const removeIds = parseListField(req.body.removeGalleryIds);
      const remaining = [];
      for (const img of project.images) {
        if (removeIds.includes(String(img._id))) {
          if (img.publicId) await deleteStoredImage(img.publicId);
        } else {
          remaining.push(img);
        }
      }
      project.images = remaining;
    }

    const galleryFiles = req.files?.galleryImages || [];
    for (const file of galleryFiles) {
      const uploaded = await persistUploadedImage(file, 'sastechs/projects');
      project.images.push({ url: uploaded.url, publicId: uploaded.publicId });
    }

    await project.save();

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'PROJECT_UPDATED',
      entityType: 'Project',
      entityId: project._id,
      details: `Updated project "${project.title}"`,
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Project updated successfully.', project });
  } catch (err) {
    next(err);
  }
};

exports.deleteProject = async (req, res, next) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ success: false, message: 'Project not found.' });
    }

    if (project.coverImagePublicId) {
      await deleteStoredImage(project.coverImagePublicId);
    }
    for (const img of project.images || []) {
      if (img.publicId) await deleteStoredImage(img.publicId);
    }

    await logActivity({
      actorType: 'admin',
      actorId: req.admin._id,
      actorName: req.admin.name,
      action: 'PROJECT_DELETED',
      entityType: 'Project',
      entityId: project._id,
      details: `Deleted project "${project.title}"`,
      ipAddress: req.ip,
    });

    res.json({ success: true, message: 'Project deleted successfully.' });
  } catch (err) {
    next(err);
  }
};
