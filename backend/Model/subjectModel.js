const mongoose = require("mongoose");

const lectureSchema = new mongoose.Schema({
  subjectName: { type: String, required: true },
  subjectCode: { type: String, required: true },
  teacherName: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  roomNumber: { type: String },
  type: {
    type: String,
    enum: ["Lecture", "Lab", "Tutorial"],
    default: "Lecture",
  },
});

const dailyScheduleSchema = new mongoose.Schema({
  day: {
    type: String,
    enum: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    required: true,
  },
  date: { type: Date, required: true },
  lectures: {
    type: [lectureSchema],
    validate: [(arr) => arr.length <= 6, "Cannot exceed 6 lectures per day"],
  },
});

const DailySchedule = new mongoose.model("DailySchedule", dailyScheduleSchema);
module.exports = DailySchedule;
