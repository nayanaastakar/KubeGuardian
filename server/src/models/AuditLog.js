import mongoose, { Schema } from 'mongoose';
const AuditLogSchema = new Schema({
    action: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        enum: ['security', 'remediation', 'rbac', 'system', 'auth'],
        required: true
    },
    actor: {
        type: String,
        required: true,
        default: 'system'
    },
    target: {
        type: String,
        required: true
    },
    details: {
        type: Schema.Types.Mixed,
        default: {}
    },
    status: {
        type: String,
        enum: ['success', 'failure', 'warning'],
        default: 'success'
    }
}, {
    timestamps: { createdAt: true, updatedAt: false }
});
export const AuditLog = mongoose.model('AuditLog', AuditLogSchema);
