import mongoose, { Schema } from 'mongoose';
const ProjectSchema = new Schema({
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    environment: {
        type: String,
        enum: ['production', 'staging', 'development', 'testing'],
        default: 'development',
    },
    status: {
        type: String,
        enum: ['active', 'inactive', 'archived'],
        default: 'active',
    },
    repository: { type: String, trim: true },
    team: { type: String, trim: true },
    tags: [{ type: String }],
    securityScore: { type: Number, default: 0 },
    totalVulnerabilities: { type: Number, default: 0 },
    criticalVulnerabilities: { type: Number, default: 0 },
    complianceScore: { type: Number, default: 0 },
    clusterCount: { type: Number, default: 0 },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    lastScanned: { type: Date },
}, { timestamps: true });
export const Project = mongoose.model('Project', ProjectSchema);
