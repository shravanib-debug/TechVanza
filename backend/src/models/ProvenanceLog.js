const mongoose = require('mongoose');

const provenanceLogSchema = mongoose.Schema(
    {
        listing: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Listing',
            required: true,
        },
        transaction: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Transaction',
        },
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Order',
        },
        eventType: {
            type: String,
            enum: [
                'created',
                'listed',
                'quality_verified',
                'quote_requested',
                'sold',
                'picked_up',
                'in_transit',
                'quality_check',
                'delivered',
                'processed',
                'recycled',
                'manufactured',
            ],
            required: true,
        },
        actor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        actorRole: {
            type: String,
            enum: ['generator', 'recycler', 'manufacturer', 'worker', 'admin', 'system'],
        },
        location: {
            type: {
                type: String,
                enum: ['Point'],
                default: 'Point',
            },
            coordinates: [Number],
            address: String,
        },
        description: {
            type: String,
        },
        metadata: {
            quantity: Number,
            unit: String,
            quality: String,
            temperature: Number,
            humidity: Number,
            photos: [String],
            certificates: [String],
        },
        hash: {
            type: String,
        },
        previousHash: {
            type: String,
        },
        signature: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// Index for efficient queries
provenanceLogSchema.index({ listing: 1, createdAt: 1 });
provenanceLogSchema.index({ transaction: 1 });

// Generate hash before saving (simplified blockchain-like)
provenanceLogSchema.pre('save', function (next) {
    if (this.isNew) {
        const crypto = require('crypto');
        const data = JSON.stringify({
            listing: this.listing,
            eventType: this.eventType,
            actor: this.actor,
            timestamp: this.createdAt || new Date(),
            previousHash: this.previousHash,
        });
        this.hash = crypto.createHash('sha256').update(data).digest('hex');
    }
    next();
});

const ProvenanceLog = mongoose.model('ProvenanceLog', provenanceLogSchema);

module.exports = ProvenanceLog;
