const mongoose = require('mongoose');

const categorySchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            unique: true,
            trim: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        description: {
            type: String,
        },
        icon: {
            type: String,
        },
        image: {
            type: String,
        },
        parent: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category',
            default: null,
        },
        subCategories: [{
            name: String,
            slug: String,
            description: String,
        }],
        attributes: [{
            name: String,
            type: { type: String, enum: ['text', 'number', 'select', 'boolean'] },
            options: [String],
            required: Boolean,
        }],
        qualityGrades: {
            type: [String],
            default: ['A', 'B', 'C'],
        },
        units: {
            type: [String],
            default: ['kg', 'ton', 'pcs'],
        },
        averagePrice: {
            type: Number,
        },
        priceRange: {
            min: Number,
            max: Number,
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        sortOrder: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Index for efficient queries
categorySchema.index({ slug: 1 });
categorySchema.index({ parent: 1 });

const Category = mongoose.model('Category', categorySchema);

module.exports = Category;
