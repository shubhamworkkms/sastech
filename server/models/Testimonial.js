const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema(
  {
    clientName: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: 120,
    },
    role: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    company: {
      type: String,
      trim: true,
      maxlength: 140,
      default: '',
    },
    industry: {
      type: String,
      trim: true,
      default: '',
    },
    quote: {
      type: String,
      required: [true, 'Testimonial quote is required'],
      trim: true,
      maxlength: 1200,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: 5,
    },
    avatarUrl: {
      type: String,
      default: '',
    },
    projectTitle: {
      type: String,
      trim: true,
      default: '',
    },
    featured: {
      type: Boolean,
      default: true,
    },
    published: {
      type: Boolean,
      default: true,
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

testimonialSchema.index({ published: 1, displayOrder: 1, createdAt: -1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);
