const express = require('express');
const router = express.Router();
const auth = require('../middlewares/auth.middleware');
const adminController = require('../controllers/admin.controller');

// Admin middleware - check for admin role
const adminAuth = () => async (req, res, next) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ message: 'Access denied. Admin only.' });
    }
    next();
};

router.use(auth());
router.use(adminAuth());

// User management
router.get('/users', adminController.getUsers);
router.get('/users/:userId', adminController.getUser);
router.patch('/users/:userId', adminController.updateUser);
router.patch('/users/:userId/status', adminController.toggleUserStatus);
router.post('/users/:userId/verify-kyc', adminController.verifyKYC);

// Listing moderation
router.get('/listings', adminController.getListingsForModeration);
router.post('/listings/:listingId/moderate', adminController.moderateListing);

// Analytics
router.get('/analytics', adminController.getAnalytics);

// System health
router.get('/health', adminController.getSystemHealth);

module.exports = router;
