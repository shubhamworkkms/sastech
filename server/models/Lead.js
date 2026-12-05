const mongoose = require('mongoose');

const leadNoteSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true, maxlength: 2000 },
    addedBy: { type: String, default: 'Admin' },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const leadSchema = new mongoose.Schema(
  {
    leadId: {
      type: String,
      required: true,
      unique: true,
      index: true,
    },
    formType: {
      type: String,
      enum: ['quote', 'callback', 'consultation', 'contact', 'service_enquiry'],
      default: 'contact',
      index: true,
    },
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      lowercase: true,
      trim: true,
      index: true,
    },
    mobile: {
      type: String,
      required: [true, 'Mobile number is required'],
      trim: true,
      maxlength: 30,
    },
    companyName: {
      type: String,
      trim: true,
      maxlength: 150,
      default: '',
    },
    serviceRequired: {
      type: String,
      required: [true, 'Service required is needed'],
      trim: true,
      index: true,
    },
    serviceRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      default: null,
    },
    projectBudget: {
      type: String,
      trim: true,
      default: 'Not specified',
    },
    projectDescription: {
      type: String,
      trim: true,
      maxlength: 4000,
      default: '',
    },
    preferredDate: {
      type: String,
      trim: true,
      default: '',
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'In Discussion', 'Follow-up', 'Converted', 'Rejected'],
      default: 'New',
      index: true,
    },
    notes: [leadNoteSchema],
    followUpDate: {
      type: Date,
      default: null,
    },
    userRef: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null,
    },
    sourcePage: {
      type: String,
      trim: true,
      default: '/',
    },
    submissionFingerprint: {
      type: String,
      index: true,
      select: false,
    },
  },
  { timestamps: true }
);

leadSchema.index({ createdAt: -1 });
leadSchema.index({ status: 1, createdAt: -1 });
leadSchema.index({ serviceRequired: 1, createdAt: -1 });

module.exports = mongoose.model('Lead', leadSchema);
