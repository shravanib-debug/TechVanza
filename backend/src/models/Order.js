const mongoose = require('mongoose');

const orderSchema = mongoose.Schema(
    {
        orderNumber: {
            type: String,
            required: true,
            unique: true,
        },
        transaction: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Transaction',
            required: true,
        },
        listing: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Listing',
            required: true,
        },
        buyer: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        seller: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        items: [{
            title: String,
            category: String,
            quantity: Number,
            unit: String,
            quality: String,
            pricePerUnit: Number,
            totalPrice: Number,
        }],
        pricing: {
            subtotal: Number,
            tax: Number,
            deliveryFee: Number,
            discount: Number,
            total: Number,
        },
        deliveryAddress: {
            street: String,
            city: String,
            state: String,
            pincode: String,
            country: { type: String, default: 'India' },
            coordinates: {
                type: [Number],
            },
            contactName: String,
            contactPhone: String,
        },
        pickupAddress: {
            street: String,
            city: String,
            state: String,
            pincode: String,
            country: { type: String, default: 'India' },
            coordinates: {
                type: [Number],
            },
            contactName: String,
            contactPhone: String,
        },
        status: {
            type: String,
            enum: [
                'pending',
                'confirmed',
                'processing',
                'ready_for_pickup',
                'picked_up',
                'in_transit',
                'delivered',
                'completed',
                'cancelled',
                'refunded',
            ],
            default: 'pending',
        },
        statusHistory: [{
            status: String,
            timestamp: { type: Date, default: Date.now },
            note: String,
            updatedBy: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'User',
            },
        }],
        deliveryPartner: {
            name: String,
            phone: String,
            vehicleNumber: String,
        },
        estimatedDelivery: {
            type: Date,
        },
        actualDelivery: {
            type: Date,
        },
        notes: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// Generate order number before saving
orderSchema.pre('save', async function (next) {
    if (this.isNew) {
        const count = await mongoose.model('Order').countDocuments();
        this.orderNumber = `ORD${Date.now()}${(count + 1).toString().padStart(4, '0')}`;
    }
    next();
});

// Index for efficient queries
orderSchema.index({ buyer: 1, createdAt: -1 });
orderSchema.index({ seller: 1, createdAt: -1 });
orderSchema.index({ status: 1 });
// orderNumber index is automatically created by unique: true in schema

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
