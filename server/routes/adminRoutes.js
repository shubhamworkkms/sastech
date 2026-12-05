const express = require('express');
const adminAuthController = require('../controllers/adminAuthController');
const adminDashboardController = require('../controllers/adminDashboardController');
const adminUserController = require('../controllers/adminUserController');
const { protectAdmin } = require('../middleware/authMiddleware');
const { adminLoginLimiter } = require('../middleware/rateLimitMiddleware');

const router = express.Router();

// Admin Authentication
router.post('/auth/login', adminLoginLimiter, adminAuthController.login);
router.post('/auth/logout', adminAuthController.logout);
router.post('/auth/forgot-password', adminLoginLimiter, adminAuthController.forgotPassword);
router.post('/auth/reset-password', adminAuthController.resetPassword);
router.get('/auth/me', protectAdmin, adminAuthController.getMe);
router.put('/auth/profile', protectAdmin, adminAuthController.updateProfile);
router.put('/auth/change-password', protectAdmin, adminAuthController.changePassword);

// Dashboard, Analytics & Notifications
router.get('/dashboard', protectAdmin, adminDashboardController.getDashboardOverview);
router.get('/analytics', protectAdmin, adminDashboardController.getAnalytics);
router.get('/activity', protectAdmin, adminDashboardController.getActivityLogs);
router.get('/search', protectAdmin, adminDashboardController.globalSearch);
router.get('/notifications', protectAdmin, adminDashboardController.getNotifications);
router.put('/notifications/read-all', protectAdmin, adminDashboardController.markAllNotificationsRead);
router.put('/notifications/:id/read', protectAdmin, adminDashboardController.markNotificationRead);

// User Management
router.get('/users', protectAdmin, adminUserController.getUsers);
router.get('/users/:id', protectAdmin, adminUserController.getUserById);
router.put('/users/:id', protectAdmin, adminUserController.updateUser);
router.delete('/users/:id', protectAdmin, adminUserController.deleteUser);

module.exports = router;
