import mongoose, { Schema } from 'mongoose';
const AlertSchema = new Schema({
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    severity: {
        type: String,
        enum: ['critical', 'high', 'medium', 'low'],
        required: true
    },
    status: {
        type: String,
        enum: ['active', 'acknowledged', 'resolved'],
        default: 'active'
    },
    clusterId: {
        type: Schema.Types.ObjectId,
        ref: 'Cluster',
        required: true
    },
    namespace: {
        type: String,
        trim: true
    },
    source: {
        type: String,
        required: true,
        trim: true
    },
    labels: {
        type: Map,
        of: String,
        default: new Map()
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    acknowledgedAt: {
        type: Date
    },
    resolvedAt: {
        type: Date
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
    timestamps: true
});
export const Alert = mongoose.model('Alert', AlertSchema);
