const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const { uploadService } = require('../services');

/**
 * Upload single image
 */
const uploadImage = catchAsync(async (req, res) => {
    if (!req.file) {
        return res.status(httpStatus.BAD_REQUEST).send({ message: 'No file uploaded' });
    }

    const folder = req.body.folder || 'images';
    const result = await uploadService.uploadImage(req.file, folder);
    
    res.send(result);
});

/**
 * Upload multiple images
 */
const uploadImages = catchAsync(async (req, res) => {
    if (!req.files || req.files.length === 0) {
        return res.status(httpStatus.BAD_REQUEST).send({ message: 'No files uploaded' });
    }

    const folder = req.body.folder || 'images';
    const results = await uploadService.uploadMultipleFiles(req.files, folder);
    
    res.send(results);
});

/**
 * Upload document
 */
const uploadDocument = catchAsync(async (req, res) => {
    if (!req.file) {
        return res.status(httpStatus.BAD_REQUEST).send({ message: 'No file uploaded' });
    }

    const folder = req.body.folder || 'documents';
    const result = await uploadService.uploadDocument(req.file, folder);
    
    res.send(result);
});

/**
 * Delete file
 */
const deleteFile = catchAsync(async (req, res) => {
    const { url } = req.body;
    
    if (!url) {
        return res.status(httpStatus.BAD_REQUEST).send({ message: 'URL is required' });
    }

    await uploadService.deleteFileByUrl(url);
    res.status(httpStatus.NO_CONTENT).send();
});

/**
 * Get signed URL for private file
 */
const getSignedUrl = catchAsync(async (req, res) => {
    const { key } = req.query;
    
    if (!key) {
        return res.status(httpStatus.BAD_REQUEST).send({ message: 'Key is required' });
    }

    const url = await uploadService.getSignedDownloadUrl(key);
    res.send({ url });
});

module.exports = {
    uploadImage,
    uploadImages,
    uploadDocument,
    deleteFile,
    getSignedUrl,
};
