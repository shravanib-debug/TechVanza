const express = require('express');
const router = express.Router();
const multer = require('multer');
const auth = require('../middlewares/auth.middleware');
const uploadController = require('../controllers/upload.controller');

// Configure multer for memory storage
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 10 * 1024 * 1024, // 10MB limit
    },
});

router.use(auth());

router.post('/image', upload.single('file'), uploadController.uploadImage);
router.post('/images', upload.array('files', 5), uploadController.uploadImages);
router.post('/document', upload.single('file'), uploadController.uploadDocument);
router.delete('/file', uploadController.deleteFile);
router.get('/signed-url', uploadController.getSignedUrl);

module.exports = router;
