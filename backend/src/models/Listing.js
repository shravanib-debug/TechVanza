const mongoose = require('mongoose');

const listingSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true,
        },
        description: {
            type: String,
            required: true,
        },
        category: {
            type: String,
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
        },
        unit: {
            type: String,
            required: true,
            default: 'kg',
        },
        quality: {
            type: String,
            enum: ['A', 'B', 'C'],
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        location: {
            type: {
                type: String,
                enum: ['Point'],
                default: 'Point',
            },
            coordinates: {
                type: [Number],
                required: true,
            },
            address: String,
        },
        images: [String],
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        status: {
            type: String,
            enum: ['active', 'sold', 'expired'],
            default: 'active',
        },
    },
    {
        timestamps: true,
    }
);

// Index for geospatial queries
listingSchema.index({ location: '2dsphere' });

const Listing = mongoose.model('Listing', listingSchema);

module.exports = Listing;
