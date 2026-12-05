const mongoose = require('mongoose');

const activityLogSchema = new mongoose.Schema(
  {
    actorType: {
      type: String,
      enum: ['admin', 'user', 'system', 'visitor'],
      default: 'system',
    },
    actorId: {
      type: String,
      default: '',
    },
    actorName: {
      type: String,
      default: 'System',
    },
    action: {
      type: String,
      required: true,
      trim: true,
    },
    entityType: {
      type: String,
      trim: true,
      default: '',
    },
    entityId: {
      type: String,
      default: '',
    },
    details: {
      type: String,
      default: '',
    },
    ipAddress: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

activityLogSchema.index({ createdAt: -1 });
activityLogSchema.index({ entityType: 1, createdAt: -1 });

module.exports = mongoose.model('ActivityLog', activityLogSchema);
