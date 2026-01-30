const express = require('express');
const multer = require('multer');
const wasteDetectionController = require('../controllers/wasteDetection.controller');
const auth = require('../middlewares/auth.middleware');

const router = express.Router();

// Configure multer for memory storage (to get buffer)
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB
    },
});

/**
 * @route   POST /api/v1/waste/detect
 * @desc    Detect waste type from image and return autofill data
 * @access  Private
 */
router.post('/detect', auth(), upload.single('image'), wasteDetectionController.detectWaste);

module.exports = router;
