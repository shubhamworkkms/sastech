const express = require('express');
const serviceController = require('../controllers/serviceController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { upload } = require('../services/uploadService');

const router = express.Router();

router.get('/', serviceController.getServices);
router.get('/admin/all', protectAdmin, serviceController.getAdminServices);
router.get('/:slugOrId', serviceController.getServiceBySlugOrId);
router.post('/', protectAdmin, upload.single('image'), serviceController.createService);
router.put('/:id', protectAdmin, upload.single('image'), serviceController.updateService);
router.delete('/:id', protectAdmin, serviceController.deleteService);

module.exports = router;
