const mongoose = require("mongoose");

const feedbackSchema = new mongoose.Schema({
  serviceType: {
    type: String,
    required: true
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  comment: {
    type: String
  },
  userRole: {
    type: String,
    enum: ["student", "staff"],
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Feedback", feedbackSchema);
