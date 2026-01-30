const httpStatus = require('http-status');
const wasteDetectionService = require('../services/wasteDetection.service');
const logger = require('../config/logger');

/**
 * @desc    Detect waste type from an uploaded image
 * @route   POST /api/v1/waste/detect
 * @access  Private
 */
const detectWaste = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(httpStatus.BAD_REQUEST).json({
                status: 'error',
                message: 'No image file provided. Please upload an image.',
            });
        }

        // Validate file type
        const allowedMimeTypes = ['image/jpeg', 'image/png', 'image/jpg'];
        if (!allowedMimeTypes.includes(req.file.mimetype)) {
            return res.status(httpStatus.BAD_REQUEST).json({
                status: 'error',
                message: 'Invalid file type. Only JPG and PNG are allowed.',
            });
        }

        // Validate file size (5MB limit)
        const maxSize = 5 * 1024 * 1024;
        if (req.file.size > maxSize) {
            return res.status(httpStatus.BAD_REQUEST).json({
                status: 'error',
                message: 'File too large. Maximum size is 5MB.',
            });
        }

        const imageBuffer = req.file.buffer;

        // Call HF API
        const predictions = await wasteDetectionService.detectWasteFromImage(imageBuffer);

        // Map prediction to autofill data
        const result = wasteDetectionService.mapPredictionToMetadata(predictions);

        logger.info(`Waste detected: ${result.aiPrediction.label} (confidence: ${result.aiPrediction.confidence})`);

        return res.status(httpStatus.OK).json({
            status: 'success',
            ai_prediction: result.aiPrediction,
            autofill: result.autofill,
            editable: result.editable,
            low_confidence: result.lowConfidence,
        });

    } catch (error) {
        logger.error('Waste detection error:', error.message);
        return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
            status: 'error',
            message: error.message || 'An error occurred during waste detection.',
        });
    }
};

module.exports = {
    detectWaste,
};
