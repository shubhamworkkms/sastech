const mongoose = require('mongoose');

const faqSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, 'FAQ question is required'],
      trim: true,
      maxlength: 300,
    },
    answer: {
      type: String,
      required: [true, 'FAQ answer is required'],
      trim: true,
      maxlength: 2500,
    },
    category: {
      type: String,
      trim: true,
      default: 'General',
      index: true,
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

faqSchema.index({ published: 1, displayOrder: 1, createdAt: 1 });

module.exports = mongoose.model('FAQ', faqSchema);
