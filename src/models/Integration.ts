import mongoose from 'mongoose';

const IntegrationSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    provider: {
        type: String,
        enum: ['reddit'],
        required: true,
    },
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true,
    },
    credentials: {
        clientId: String,
        clientSecret: String,
    },
    accessToken: {
        type: String,
        // required: false - generated after connection
    },
    refreshToken: {
        type: String,
    },
    expiresAt: {
        type: Date,
    },
    profile: {
        username: String,
        avatar: String,
        id: String,
    },
}, {
    timestamps: true,
});

// Compound index to ensure uniqueness per user per provider per product
IntegrationSchema.index({ userId: 1, provider: 1, productId: 1 }, { unique: true });

export default mongoose.models.Integration || mongoose.model('Integration', IntegrationSchema);
