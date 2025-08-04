const mongoose = require("mongoose");

const allowedSubjects = [
  "Data Structures & Algorithms",
  "Operating Systems",
  "Computer Networks",
  "Database Management Systems",
  "Software Engineering",
  "Theory of Computation",
  "Programming Languages",
  "Computer Architecture",
  "Cybersecurity",
  "Web Development",

  "Statistics & Probability",
  "Data Mining",
  "Data Visualization",
  "Machine Learning",
  "Big Data Analytics",
  "Data Wrangling & Preprocessing",
  "Python/R Programming",
  "Predictive Modeling",
  "Data Ethics & Privacy",

  "Deep Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Reinforcement Learning",
  "Robotics",
  "AI Ethics",
  "Knowledge Representation & Reasoning",
  "Expert Systems",
  "Robotics Fundamentals",
  "Control Systems",
  "Sensors & Actuators",
  "Embedded Systems",
  "Kinematics & Dynamics",
  "Robot Operating Systems (ROS)",
  "Mechatronics",
  "Autonomous Systems",
];
const studentSchemaInfo = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  phoneNumber: {
    type: String,
    required: true,
  },
  profileImage: { type: String },
  caste: {
    type: String,
    required: true,
  },
  branch: {
    type: String,
    required: true,
  },
  semester: {
    type: Number,
    required: true,
  },
  subject: [
    {
      type: String,
      enum: allowedSubjects,
      required: true,
    },
  ],
  parent: {
    fatherName: {
      type: String,
      required: true,
    },
    fatherPhone: {
      type: String,
      required: true,
    },
    fatherEmail: {
      type: String,
      required: true,
    },
    fatherOccupation: {
      // <-- fixed typo
      type: String,
      required: true,
    },
    fatherEducation: {
      type: String,
      required: true,
    },
    motherName: {
      type: String,
      required: true,
    },
    motherPhone: {
      type: String,
      required: true,
    },
    motherEmail: {
      type: String,
      required: true,
    },
    motherOccupation: {
      // <-- fixed typo
      type: String,
      required: true,
    },
    motherEducation: {
      type: String,
      required: true,
    },
  },
});

const Student = mongoose.model("Student", studentSchemaInfo);
module.exports = Student;
