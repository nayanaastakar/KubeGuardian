import mongoose, { Schema } from 'mongoose';
const ClusterSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    endpoint: {
        type: String,
        required: true,
        trim: true
    },
    version: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ['healthy', 'unhealthy', 'connecting', 'disconnected'],
        default: 'disconnected'
    },
    nodeCount: {
        type: Number,
        default: 0
    },
    namespaceCount: {
        type: Number,
        default: 0
    },
    podCount: {
        type: Number,
        default: 0
    },
    kubeconfig: {
        type: String,
        select: false // Don't return sensitive data by default
    },
    createdBy: {
        type: Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
}, {
    timestamps: true
});
export const Cluster = mongoose.model('Cluster', ClusterSchema);
