const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    dosage: {
      type: String, // e.g., "500mg"
      required: true,
    },
    frequency: {
      type: String, // e.g., "twice a day"
      required: true,
    },
    duration: {
      type: Number, // in days
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Medicine', medicineSchema);