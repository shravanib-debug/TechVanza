const axios = require('axios');
const logger = require('../config/logger');

// Using a simpler image classification model that works well with HF Inference API
const HF_API_URL = 'https://api-inference.huggingface.co/models/microsoft/resnet-50';

/**
 * Mapping from model labels to business-ready metadata.
 * ResNet-50 outputs ImageNet labels, we map common ones to waste categories.
 */
const WASTE_MAPPING = {
    'plastic': {
        category: 'Recyclable',
        handling: 'Clean and dry before disposal',
        bin: 'Blue',
        recyclerType: 'Plastic Recycler',
        environmentalNote: 'Can take 500+ years to decompose. Recycling reduces ocean pollution.',
    },
    'paper': {
        category: 'Recyclable',
        handling: 'Keep dry, remove any plastic coatings',
        bin: 'Blue',
        recyclerType: 'Paper/Cardboard Recycler',
        environmentalNote: 'Recycling 1 ton of paper saves 17 trees.',
    },
    'cardboard': {
        category: 'Recyclable',
        handling: 'Flatten boxes, keep dry',
        bin: 'Blue',
        recyclerType: 'Paper/Cardboard Recycler',
        environmentalNote: 'Highly recyclable, reduces deforestation.',
    },
    'glass': {
        category: 'Recyclable',
        handling: 'Rinse and remove lids',
        bin: 'Green',
        recyclerType: 'Glass Recycler',
        environmentalNote: 'Glass can be recycled endlessly without quality loss.',
    },
    'metal': {
        category: 'Recyclable',
        handling: 'Rinse, remove labels if possible',
        bin: 'Yellow',
        recyclerType: 'Metal Recycler',
        environmentalNote: 'Recycling aluminum saves 95% of energy vs. new production.',
    },
    'bottle': {
        category: 'Recyclable',
        handling: 'Rinse and remove caps',
        bin: 'Blue/Green',
        recyclerType: 'Plastic/Glass Recycler',
        environmentalNote: 'Bottles are highly recyclable materials.',
    },
    'can': {
        category: 'Recyclable',
        handling: 'Rinse before recycling',
        bin: 'Yellow',
        recyclerType: 'Metal Recycler',
        environmentalNote: 'Aluminum cans can be recycled indefinitely.',
    },
    'organic': {
        category: 'Compostable',
        handling: 'Separate from non-organic waste',
        bin: 'Brown/Green',
        recyclerType: 'Composting Facility',
        environmentalNote: 'Composting creates nutrient-rich soil.',
    },
    'trash': {
        category: 'Non-Recyclable',
        handling: 'Dispose in general waste',
        bin: 'Black',
        recyclerType: 'Waste Management',
        environmentalNote: 'Consider reducing consumption of non-recyclable items.',
    },
    'unknown': {
        category: 'Mixed/Unknown',
        handling: 'Manual sorting recommended',
        bin: 'Unknown',
        recyclerType: 'General Waste Handler',
        environmentalNote: 'When in doubt, check local guidelines.',
    },
};

// Map ImageNet labels to our waste categories
const LABEL_TO_WASTE_MAP = {
    'water bottle': 'bottle',
    'plastic bag': 'plastic',
    'pop bottle': 'bottle',
    'wine bottle': 'glass',
    'beer bottle': 'glass',
    'beer glass': 'glass',
    'carton': 'cardboard',
    'envelope': 'paper',
    'packet': 'plastic',
    'paper towel': 'paper',
    'tissue': 'paper',
    'can opener': 'metal',
    'tin can': 'can',
    'bucket': 'plastic',
    'container': 'plastic',
    'cup': 'plastic',
    'mug': 'glass',
    'pitcher': 'plastic',
    'banana': 'organic',
    'orange': 'organic',
    'apple': 'organic',
    'lemon': 'organic',
};

/**
 * Sends the image buffer to Hugging Face Inference API.
 * Falls back to mock detection for demo reliability.
 * @param {Buffer} imageBuffer - The image file buffer.
 * @returns {Promise<Array>} - Array of predictions [{label, score}, ...]
 */
const detectWasteFromImage = async (imageBuffer) => {
    const USE_MOCK = process.env.USE_MOCK_AI === 'true';
    const HF_TOKEN = process.env.HUGGINGFACE_API_TOKEN;

    if (USE_MOCK) {
        logger.info('Using mock AI detection (USE_MOCK_AI=true)');
        return getMockPrediction();
    }

    if (!HF_TOKEN || HF_TOKEN === 'your_huggingface_token_here') {
        logger.warn('HF token not configured, using mock detection');
        return getMockPrediction();
    }

    try {
        logger.info('Calling HF API with token:', HF_TOKEN.substring(0, 10) + '...');

        const response = await axios.post(
            HF_API_URL,
            imageBuffer,
            {
                headers: {
                    Authorization: `Bearer ${HF_TOKEN}`,
                    'Content-Type': 'application/octet-stream',
                },
                timeout: 30000,
            }
        );
        logger.info('HF API Response:', JSON.stringify(response.data));
        return response.data;
    } catch (error) {
        logger.error('HF API Error Status:', error.response?.status);
        logger.error('HF API Error Data:', JSON.stringify(error.response?.data));
        logger.error('HF API Error Message:', error.message);

        // Check for model loading (503) - common with HF free tier
        if (error.response?.status === 503) {
            logger.warn('Model is loading, using mock detection as fallback');
            return getMockPrediction();
        }

        // For demo purposes, fall back to mock if HF fails
        logger.warn('HF API failed, falling back to mock detection');
        return getMockPrediction();
    }
};

/**
 * Returns a mock prediction for demo purposes.
 * Randomly selects a waste type to simulate real detection.
 */
const getMockPrediction = () => {
    const mockLabels = [
        { label: 'water bottle', score: 0.85 },
        { label: 'plastic bag', score: 0.78 },
        { label: 'cardboard', score: 0.82 },
        { label: 'tin can', score: 0.76 },
        { label: 'banana', score: 0.91 },
        { label: 'paper towel', score: 0.73 },
        { label: 'wine bottle', score: 0.88 },
    ];

    // Return a random mock prediction
    const randomIndex = Math.floor(Math.random() * mockLabels.length);
    return [mockLabels[randomIndex]];
};

/**
 * Maps the top prediction to business metadata.
 * Uses LABEL_TO_WASTE_MAP to convert ImageNet labels to waste categories.
 * @param {Array} predictions - Array of predictions from HF API.
 * @param {number} confidenceThreshold - Minimum confidence to accept.
 * @returns {Object} - Autofill data.
 */
const mapPredictionToMetadata = (predictions, confidenceThreshold = 0.3) => {
    if (!predictions || predictions.length === 0) {
        return {
            aiPrediction: { label: 'unknown', confidence: 0 },
            autofill: WASTE_MAPPING['unknown'],
            editable: true,
            lowConfidence: true,
        };
    }

    const topPrediction = predictions[0];
    const rawLabel = topPrediction.label?.toLowerCase() || 'unknown';
    const confidence = topPrediction.score || 0;

    // Try to map the ImageNet label to a waste category
    let wasteCategory = 'unknown';

    // First check direct mapping
    if (LABEL_TO_WASTE_MAP[rawLabel]) {
        wasteCategory = LABEL_TO_WASTE_MAP[rawLabel];
    }
    // Then check if any key is contained in the label
    else {
        for (const [key, value] of Object.entries(LABEL_TO_WASTE_MAP)) {
            if (rawLabel.includes(key) || key.includes(rawLabel)) {
                wasteCategory = value;
                break;
            }
        }
    }
    // Finally check if the label directly matches a waste mapping key
    if (wasteCategory === 'unknown' && WASTE_MAPPING[rawLabel]) {
        wasteCategory = rawLabel;
    }

    const isLowConfidence = confidence < confidenceThreshold;

    return {
        aiPrediction: {
            label: topPrediction.label,
            confidence: parseFloat(confidence.toFixed(2)),
        },
        autofill: WASTE_MAPPING[wasteCategory] || WASTE_MAPPING['unknown'],
        detectedCategory: wasteCategory,
        editable: true,
        lowConfidence: isLowConfidence,
    };
};

module.exports = {
    detectWasteFromImage,
    mapPredictionToMetadata,
    WASTE_MAPPING,
};
