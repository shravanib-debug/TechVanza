const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true,
        },
        phone: {
            type: String,
            trim: true,
        },
        password: {
            type: String,
            required: true,
            private: true,
        },
        role: {
            type: String,
            enum: ['generator', 'recycler', 'manufacturer', 'worker', 'admin'],
            default: 'generator',
        },
        avatar: {
            type: String,
            default: null,
        },
        address: {
            street: String,
            city: String,
            state: String,
            pincode: String,
            country: { type: String, default: 'India' },
        },
        location: {
            type: {
                type: String,
                enum: ['Point'],
                default: 'Point',
            },
            coordinates: {
                type: [Number],
                default: [0, 0],
            },
        },
        preferences: {
            materials: [String],
            maxDistance: { type: Number, default: 50 },
            priceRange: {
                min: Number,
                max: Number,
            },
            qualityGrades: [String],
        },
        isEmailVerified: {
            type: Boolean,
            default: false,
        },
        isPhoneVerified: {
            type: Boolean,
            default: false,
        },
        isKYCVerified: {
            type: Boolean,
            default: false,
        },
        kycDocuments: [{
            type: { type: String },
            url: String,
            status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
            uploadedAt: Date,
        }],
        trustScore: {
            type: Number,
            default: 0,
            min: 0,
            max: 100,
        },
        totalTransactions: {
            type: Number,
            default: 0,
        },
        status: {
            type: String,
            enum: ['active', 'inactive', 'banned'],
            default: 'active',
        },
    },
    {
        timestamps: true,
    }
);

// Index for geospatial queries
userSchema.index({ location: '2dsphere' });

/**
 * Check if email is taken
 */
userSchema.statics.isEmailTaken = async function (email, excludeUserId) {
    const user = await this.findOne({ email, _id: { $ne: excludeUserId } });
    return !!user;
};

/**
 * Check if password matches
 */
userSchema.methods.isPasswordMatch = async function (password) {
    return bcrypt.compare(password, this.password);
};

/**
 * Hash password before saving
 */
userSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

/**
 * Transform to JSON (hide password)
 */
userSchema.methods.toJSON = function () {
    const obj = this.toObject();
    delete obj.password;
    return obj;
};

const User = mongoose.model('User', userSchema);

module.exports = User;
