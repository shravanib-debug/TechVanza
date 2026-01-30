const { S3Client, PutObjectCommand, DeleteObjectCommand, GetObjectCommand } = require('@aws-sdk/client-s3');
const { getSignedUrl } = require('@aws-sdk/s3-request-presigner');
const crypto = require('crypto');
const path = require('path');
const fs = require('fs').promises;

// Check if AWS credentials are configured
const USE_LOCAL_STORAGE = !process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY;

// Initialize S3 client only if credentials exist
let s3Client = null;
if (!USE_LOCAL_STORAGE) {
    s3Client = new S3Client({
        region: process.env.AWS_REGION || 'ap-south-1',
        credentials: {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID,
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
        },
    });
}

const BUCKET_NAME = process.env.AWS_S3_BUCKET || 'circular-economy-uploads';

// Local upload directory
const LOCAL_UPLOAD_DIR = path.join(__dirname, '../../uploads');

/**
 * Ensure local upload directory exists
 */
const ensureUploadDir = async (folder) => {
    const dir = path.join(LOCAL_UPLOAD_DIR, folder);
    try {
        await fs.mkdir(dir, { recursive: true });
    } catch (error) {
        // Directory might already exist
    }
    return dir;
};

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
 * Upload file to local storage (fallback for development)
 * @param {Buffer} fileBuffer
 * @param {string} originalName
 * @param {string} mimeType
 * @param {string} folder
 * @returns {Promise<Object>}
 */
const uploadFileLocal = async (fileBuffer, originalName, mimeType, folder = 'uploads') => {
    const fileName = generateFileName(originalName);
    const dir = await ensureUploadDir(folder);
    const filePath = path.join(dir, fileName);
    
    await fs.writeFile(filePath, fileBuffer);
    
    // Return URL that will be served by Express static middleware
    const url = `http://localhost:${process.env.PORT || 5001}/uploads/${folder}/${fileName}`;
    
    return {
        url,
        key: `${folder}/${fileName}`,
        fileName,
        originalName,
        mimeType,
        size: fileBuffer.length,
    };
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
    // Use local storage if AWS credentials not configured
    if (USE_LOCAL_STORAGE) {
        console.log('Using local file storage (AWS credentials not configured)');
        return uploadFileLocal(fileBuffer, originalName, mimeType, folder);
    }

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
 * Delete file from local storage
 * @param {string} key - file key (folder/filename)
 * @returns {Promise<void>}
 */
const deleteFileLocal = async (key) => {
    const filePath = path.join(LOCAL_UPLOAD_DIR, key);
    try {
        await fs.unlink(filePath);
    } catch (error) {
        console.error('Local file delete error:', error);
        // Don't throw - file might not exist
    }
};

/**
 * Delete file from S3 or local storage
 * @param {string} key - S3 object key or local file key
 * @returns {Promise<void>}
 */
const deleteFile = async (key) => {
    if (USE_LOCAL_STORAGE) {
        return deleteFileLocal(key);
    }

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
    // Handle local URLs
    if (url.includes('/uploads/')) {
        const key = url.split('/uploads/')[1];
        if (key) {
            await deleteFile(key);
        }
        return;
    }
    
    // Handle S3 URLs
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
