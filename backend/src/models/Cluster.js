import mongoose, { Schema } from 'mongoose';
const ClusterSchema = new Schema({
    name: { type: String, required: true },
    apiUrl: { type: String, required: true },
    token: { type: String, required: true },
    status: { type: String, enum: ['healthy', 'warning', 'error', 'disconnected'], default: 'disconnected' },
    version: { type: String },
    nodeCount: { type: Number, default: 0 },
    podCount: { type: Number, default: 0 },
    cpuUsage: { type: Number, default: 0 },
    memoryUsage: { type: Number, default: 0 },
    lastSync: { type: Date, default: Date.now },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true }
}, {
    timestamps: true
});
export const Cluster = mongoose.model('Cluster', ClusterSchema);
