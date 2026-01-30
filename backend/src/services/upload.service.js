const { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const crypto = require('crypto');
const path = require('path');

// Initialize S3 client
const s3Client = new S3Client({
    region: process.env.AWS_REGION || 'ap-south-1',
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
    },
});

const BUCKET_NAME = process.env.AWS_S3_BUCKET || 'circular-economy-uploads';

/**
 * Generate unique filename
 * @param {string} originalName
 * @returns {string}
 */
const generateFileName = (originalName) => {
    const ext = path.extname(originalName);
    const hash = crypto.randomBytes(16).toString('hex');
    return `${Date.now()}-${hash}${ext}`;
};

/**
 * Upload file to S3
 * @param {Buffer} fileBuffer
 * @param {string} originalName
 * @param {string} mimeType
 * @param {string} folder
 * @returns {Promise<Object>}
 */
const uploadFile = async (fileBuffer, originalName, mimeType, folder = 'uploads') => {
    const fileName = generateFileName(originalName);
    const key = `${folder}/${fileName}`;

    const command = new PutObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
        Body: fileBuffer,
        ContentType: mimeType,
        ACL: 'public-read',
    });

    try {
        await s3Client.send(command);
        
        const url = `https://${BUCKET_NAME}.s3.${process.env.AWS_REGION || 'ap-south-1'}.amazonaws.com/${key}`;
        
        return {
            url,
            key,
            fileName,
            originalName,
            mimeType,
            size: fileBuffer.length,
        };
    } catch (error) {
        console.error('S3 upload error:', error);
        throw new Error('Failed to upload file');
    }
};

/**
 * Upload multiple files
 * @param {Array} files - Array of { buffer, originalname, mimetype }
 * @param {string} folder
 * @returns {Promise<Array>}
 */
const uploadMultipleFiles = async (files, folder = 'uploads') => {
    const uploadPromises = files.map((file) =>
        uploadFile(file.buffer, file.originalname, file.mimetype, folder)
    );
    return Promise.all(uploadPromises);
};

/**
 * Delete file from S3
 * @param {string} key - S3 object key
 * @returns {Promise<void>}
 */
const deleteFile = async (key) => {
    const command = new DeleteObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
    });

    try {
        await s3Client.send(command);
    } catch (error) {
        console.error('S3 delete error:', error);
        throw new Error('Failed to delete file');
    }
};

/**
 * Delete file by URL
 * @param {string} url
 * @returns {Promise<void>}
 */
const deleteFileByUrl = async (url) => {
    const key = url.split('.amazonaws.com/')[1];
    if (key) {
        await deleteFile(key);
    }
};

/**
 * Get signed URL for private file
 * @param {string} key
 * @param {number} expiresIn - Seconds
 * @returns {Promise<string>}
 */
const getSignedDownloadUrl = async (key, expiresIn = 3600) => {
    const command = new GetObjectCommand({
        Bucket: BUCKET_NAME,
        Key: key,
    });

    return getSignedUrl(s3Client, command, { expiresIn });
};

/**
 * Upload image with validation
 * @param {Object} file
 * @param {string} folder
 * @returns {Promise<Object>}
 */
const uploadImage = async (file, folder = 'images') => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    
    if (!allowedTypes.includes(file.mimetype)) {
        throw new Error('Invalid file type. Only JPEG, PNG, WebP, and GIF are allowed.');
    }

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
        throw new Error('File too large. Maximum size is 5MB.');
    }

    return uploadFile(file.buffer, file.originalname, file.mimetype, folder);
};

/**
 * Upload document with validation
 * @param {Object} file
 * @param {string} folder
 * @returns {Promise<Object>}
 */
const uploadDocument = async (file, folder = 'documents') => {
    const allowedTypes = [
        'application/pdf',
        'image/jpeg',
        'image/png',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];
    
    if (!allowedTypes.includes(file.mimetype)) {
        throw new Error('Invalid file type. Only PDF, images, and Word documents are allowed.');
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
        throw new Error('File too large. Maximum size is 10MB.');
    }

    return uploadFile(file.buffer, file.originalname, file.mimetype, folder);
};

module.exports = {
    uploadFile,
    uploadMultipleFiles,
    deleteFile,
    deleteFileByUrl,
    getSignedDownloadUrl,
    uploadImage,
    uploadDocument,
};
