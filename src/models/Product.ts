import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    },
    name: {
        type: String,
        required: [true, 'Please provide a product name'],
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    type: {
        type: String,
        enum: ['mobile', 'saas'],
        default: 'mobile',
        required: true,
    },
    status: {
        type: String,
        enum: ['active', 'archived', 'draft'],
        default: 'active',
    },
    platform: {
        type: String,
        default: 'Unknown'
    },
    revenue: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true,
});

// Index to query products by user efficiently
ProductSchema.index({ userId: 1 });

export default mongoose.models.Product || mongoose.model('Product', ProductSchema);
