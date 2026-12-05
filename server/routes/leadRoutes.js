const express = require('express');
const leadController = require('../controllers/leadController');
const { optionalUser, protectAdmin } = require('../middleware/authMiddleware');
const { leadSubmissionLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

router.post('/', leadSubmissionLimiter, optionalUser, leadController.createLead);
router.get('/export/csv', protectAdmin, leadController.exportLeadsCsv);
router.get('/', protectAdmin, leadController.getLeads);
router.get('/:id', protectAdmin, leadController.getLeadById);
router.put('/:id', protectAdmin, leadController.updateLead);
router.delete('/:id', protectAdmin, leadController.deleteLead);

module.exports = router;
