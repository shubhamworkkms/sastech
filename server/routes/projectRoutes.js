const express = require('express');
const projectController = require('../controllers/projectController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { upload } = require('../services/uploadService');

const router = express.Router();

const uploadProjectImages = upload.fields([
  { name: 'coverImage', maxCount: 1 },
  { name: 'galleryImages', maxCount: 5 },
]);

router.get('/', projectController.getProjects);
router.get('/admin/all', protectAdmin, projectController.getAdminProjects);
router.get('/:slugOrId', projectController.getProjectBySlugOrId);
router.post('/', protectAdmin, uploadProjectImages, projectController.createProject);
router.put('/:id', protectAdmin, uploadProjectImages, projectController.updateProject);
router.delete('/:id', protectAdmin, projectController.deleteProject);

module.exports = router;
