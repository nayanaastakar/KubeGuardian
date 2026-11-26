import mongoose, { Schema } from 'mongoose';
const SettingsSchema = new Schema({
    integrations: {
        openaiApiKey: { type: String, default: '' },
        aiModel: { type: String, default: 'GPT-4 Turbo (Recommended)' },
        slackWebhookUrl: { type: String, default: '' }
    },
    notifications: {
        channels: { type: [String], default: ['slack'] },
        thresholds: { type: [String], default: ['Critical', 'High'] }
    },
    securityPolicies: {
        enforcePodSecurity: { type: Boolean, default: true },
        restrictExternalTraffic: { type: Boolean, default: false },
        autoScanImages: { type: Boolean, default: true }
    }
}, {
    timestamps: true
});
export const Settings = mongoose.model('Settings', SettingsSchema);
