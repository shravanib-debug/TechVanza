const mongoose = require('mongoose');

const requirementSchema = mongoose.Schema(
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
            enum: [
                'plastic',
                'paper',
                'metal',
                'glass',
                'textile',
                'electronics',
                'organic',
                'construction',
                'automotive',
                'other',
            ],
        },
        materialType: {
            type: String,
            required: true,
        },
        quantity: {
            type: Number,
            required: true,
            min: 0,
        },
        unit: {
            type: String,
            required: true,
            enum: ['kg', 'ton', 'piece', 'liter', 'cubic_meter'],
            default: 'kg',
        },
        qualityGrade: {
            type: String,
            enum: ['A', 'B', 'C', 'any'],
            default: 'any',
        },
        maxPrice: {
            type: Number,
            required: true,
            min: 0,
        },
        urgency: {
            type: String,
            enum: ['low', 'medium', 'high', 'urgent'],
            default: 'medium',
        },
        requiredBy: {
            type: Date,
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
                index: '2dsphere',
            },
            address: String,
        },
        manufacturer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        status: {
            type: String,
            enum: ['active', 'fulfilled', 'cancelled', 'expired'],
            default: 'active',
        },
        responses: [
            {
                supplier: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'User',
                    required: true,
                },
                message: String,
                quotedPrice: Number,
                availableQuantity: Number,
                proposedDelivery: Date,
                status: {
                    type: String,
                    enum: ['pending', 'accepted', 'rejected'],
                    default: 'pending',
                },
                createdAt: {
                    type: Date,
                    default: Date.now,
                },
            },
        ],
        tags: [String],
        specifications: {
            type: Map,
            of: String,
        },
        attachments: [String],
        viewCount: {
            type: Number,
            default: 0,
        },
        responseCount: {
            type: Number,
            default: 0,
        },
    },
    {
        timestamps: true,
    }
);

// Indexes for better query performance
requirementSchema.index({ category: 1, status: 1 });
requirementSchema.index({ manufacturer: 1 });
requirementSchema.index({ location: '2dsphere' });
requirementSchema.index({ requiredBy: 1 });
requirementSchema.index({ urgency: 1, status: 1 });

// Virtual for time remaining
requirementSchema.virtual('timeRemaining').get(function () {
    const now = new Date();
    const timeLeft = this.requiredBy.getTime() - now.getTime();
    return timeLeft > 0 ? timeLeft : 0;
});

// Update response count when responses change
requirementSchema.pre('save', function (next) {
    if (this.isModified('responses')) {
        this.responseCount = this.responses.length;
    }
    next();
});

// Auto-expire requirements
requirementSchema.pre('save', function (next) {
    if (this.requiredBy < new Date() && this.status === 'active') {
        this.status = 'expired';
    }
    next();
});

module.exports = mongoose.model('Requirement', requirementSchema);