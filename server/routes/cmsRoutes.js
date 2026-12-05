const express = require('express');
const cmsController = require('../controllers/cmsController');
const { protectAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/cms/public', cmsController.getPublicBundle);
router.get('/settings', cmsController.getSettings);
router.put('/settings', protectAdmin, cmsController.updateSettings);

router.get('/testimonials', cmsController.getTestimonials);
router.get('/admin/testimonials', protectAdmin, cmsController.getTestimonials);
router.post('/testimonials', protectAdmin, cmsController.createTestimonial);
router.put('/testimonials/:id', protectAdmin, cmsController.updateTestimonial);
router.delete('/testimonials/:id', protectAdmin, cmsController.deleteTestimonial);

router.get('/faqs', cmsController.getFaqs);
router.get('/admin/faqs', protectAdmin, cmsController.getFaqs);
router.post('/faqs', protectAdmin, cmsController.createFaq);
router.put('/faqs/:id', protectAdmin, cmsController.updateFaq);
router.delete('/faqs/:id', protectAdmin, cmsController.deleteFaq);

module.exports = router;
