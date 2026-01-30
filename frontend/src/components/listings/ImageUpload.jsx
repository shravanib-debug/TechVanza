import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import {
    Box,
    Typography,
    IconButton,
    CircularProgress,
    Alert,
    Grid,
} from '@mui/material';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
import { useUploadImageMutation, useUploadImagesMutation } from '../../redux/api/uploadApi';

const ImageUpload = ({
    maxFiles = 5,
    onUpload,
    onDelete,
    existingImages = [],
    folder = 'listings',
}) => {
    const [images, setImages] = useState(existingImages);
    const [error, setError] = useState(null);
    const [uploadImage, { isLoading: isUploading }] = useUploadImageMutation();
    const [uploadImages] = useUploadImagesMutation();

    const onDrop = useCallback(async (acceptedFiles) => {
        setError(null);
        
        if (images.length + acceptedFiles.length > maxFiles) {
            setError(`Maximum ${maxFiles} images allowed`);
            return;
        }

        try {
            // Create FormData for upload
            const formData = new FormData();
            acceptedFiles.forEach((file) => {
                formData.append('files', file);
            });
            formData.append('folder', folder);

            // Upload to server
            const result = await uploadImages(formData).unwrap();
            
            const newImages = result.map((r) => r.url);
            setImages([...images, ...newImages]);
            
            if (onUpload) {
                onUpload([...images, ...newImages]);
            }
        } catch (err) {
            setError(err?.data?.message || 'Failed to upload images');
        }
    }, [images, maxFiles, folder, uploadImages, onUpload]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        accept: {
            'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.gif'],
        },
        maxSize: 5 * 1024 * 1024, // 5MB
        disabled: isUploading || images.length >= maxFiles,
    });

    const handleRemove = (index) => {
        const newImages = images.filter((_, i) => i !== index);
        setImages(newImages);
        
        if (onDelete) {
            onDelete(images[index], index);
        }
        if (onUpload) {
            onUpload(newImages);
        }
    };

    return (
        <Box>
            {error && (
                <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
                    {error}
                </Alert>
            )}

            {/* Upload Area */}
            {images.length < maxFiles && (
                <Box
                    {...getRootProps()}
                    sx={{
                        border: '2px dashed',
                        borderColor: isDragActive ? 'primary.main' : 'grey.400',
                        borderRadius: 2,
                        p: 3,
                        textAlign: 'center',
                        cursor: isUploading ? 'not-allowed' : 'pointer',
                        bgcolor: isDragActive ? 'action.hover' : 'transparent',
                        transition: 'all 0.2s',
                        '&:hover': {
                            borderColor: 'primary.main',
                            bgcolor: 'action.hover',
                        },
                    }}
                >
                    <input {...getInputProps()} />
                    {isUploading ? (
                        <CircularProgress size={40} />
                    ) : (
                        <>
                            <CloudUploadIcon sx={{ fontSize: 48, color: 'grey.500', mb: 1 }} />
                            <Typography variant="body1" color="text.secondary">
                                {isDragActive
                                    ? 'Drop the images here...'
                                    : 'Drag & drop images here, or click to select'}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                Max {maxFiles} images, 5MB each (JPEG, PNG, WebP)
                            </Typography>
                        </>
                    )}
                </Box>
            )}

            {/* Image Preview Grid */}
            {images.length > 0 && (
                <Grid container spacing={2} sx={{ mt: 2 }}>
                    {images.map((image, index) => (
                        <Grid item xs={6} sm={4} md={3} key={index}>
                            <Box
                                sx={{
                                    position: 'relative',
                                    paddingTop: '100%',
                                    borderRadius: 1,
                                    overflow: 'hidden',
                                    border: '1px solid',
                                    borderColor: 'grey.300',
                                }}
                            >
                                <img
                                    src={image}
                                    alt={`Upload ${index + 1}`}
                                    style={{
                                        position: 'absolute',
                                        top: 0,
                                        left: 0,
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                    }}
                                />
                                <IconButton
                                    size="small"
                                    onClick={() => handleRemove(index)}
                                    sx={{
                                        position: 'absolute',
                                        top: 4,
                                        right: 4,
                                        bgcolor: 'rgba(255,255,255,0.9)',
                                        '&:hover': {
                                            bgcolor: 'error.light',
                                            color: 'white',
                                        },
                                    }}
                                >
                                    <DeleteIcon fontSize="small" />
                                </IconButton>
                            </Box>
                        </Grid>
                    ))}
                </Grid>
            )}

            <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                {images.length} / {maxFiles} images uploaded
            </Typography>
        </Box>
    );
};

export default ImageUpload;
