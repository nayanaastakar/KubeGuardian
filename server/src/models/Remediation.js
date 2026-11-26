import mongoose, { Schema } from 'mongoose';
const RemediationSchema = new Schema({
    remediationId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    title: {
        type: String,
        required: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    targetNamespace: {
        type: String,
        required: true,
        default: 'default'
    },
    targetResource: {
        type: String,
        required: true
    },
    targetKind: {
        type: String,
        enum: ['Pod', 'Deployment', 'NetworkPolicy', 'Role', 'RoleBinding', 'ServiceAccount'],
        required: true
    },
    action: {
        type: String,
        enum: [
            'restart_pod',
            'rollout_restart',
            'apply_network_policy',
            'patch_security_context',
            'scale_replicas',
            'patch_resource_limits',
            'update_image'
        ],
        required: true
    },
    riskLevel: {
        type: String,
        enum: ['low', 'medium', 'high', 'critical'],
        default: 'medium'
    },
    status: {
        type: String,
        enum: ['pending_approval', 'approved', 'rejected', 'executed', 'failed', 'rolled_back'],
        default: 'pending_approval'
    },
    dryRunDiff: {
        type: String,
        default: ''
    },
    rollbackPlan: {
        type: String,
        default: ''
    },
    requestedBy: {
        type: String,
        default: 'KubeGuardian AI Engine'
    },
    approvedBy: {
        type: String
    },
    rejectedReason: {
        type: String
    },
    executionResult: {
        type: String
    },
    alertId: {
        type: String
    },
    vulnerabilityId: {
        type: String
    },
    executedAt: {
        type: Date
    }
}, {
    timestamps: true
});
export const Remediation = mongoose.model('Remediation', RemediationSchema);
