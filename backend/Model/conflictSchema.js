const mongoose = require("mongoose");

const conflictSchema = new mongoose.Schema({
  fullName: {
    type: String,
    trim: true,
  },
  role: {
    type: String,
    trim: true,
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
  },
  message: {
    type: String,
    required: true,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Conflict", conflictSchema);
