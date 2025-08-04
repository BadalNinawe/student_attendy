const mongoose = require("mongoose");
const teacherSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    phoneNumber: {
      type: String,
      required: true,
    },
    qualification: {
      type: String,
      required: true,
    },
    profileImage: { type: String },
    experience: {
      type: Number,
      required: true,
    },
    department: {
      type: String,
      required: true,
    },
    subjects: [{ type: String, required: true }],
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    isTeacher: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    isAdmin: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const Teacher = new mongoose.model("Teacher", teacherSchema);
module.exports = Teacher;
