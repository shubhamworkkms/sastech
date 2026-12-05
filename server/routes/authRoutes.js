const express = require('express');
const authController = require('../controllers/authController');
const { protectUser } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/google/status', authController.getGoogleStatus);
router.post('/google', authController.googleLogin);
router.post('/logout', authController.logout);
router.get('/profile', protectUser, authController.getProfile);
router.put('/profile', protectUser, authController.updateProfile);

module.exports = router;
